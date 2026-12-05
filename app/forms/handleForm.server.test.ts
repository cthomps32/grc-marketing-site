import { describe, expect, it } from "vitest";

import type { ConfirmationDetails } from "./confirmation";
import type { FormDeps, FormLogLine, NewSubmission, ReviewFlag } from "./handleForm.server";
import { handleForm, MAX_BODY_BYTES } from "./handleForm.server";
import { createMemoryLimiter } from "./rateLimit.server";
import { BOT_CHECK_FIELD } from "./validate";

/** Synthetic values only (SEC-007): what a Demo request saves. */
const demoValues = {
  name: "Sam Example",
  email: "sam@example.com",
  company: "Example Co",
  system: "netsuite",
};

/** A Demo post as the page sends it: the values plus the widget's bot check token. */
const demo = { ...demoValues, [BOT_CHECK_FIELD]: "token-ok" };

/** Stand-in store, mailer, and log that record what happened. */
function setup(options: { mailFails?: boolean; storeFails?: boolean } = {}) {
  const saved: NewSubmission[] = [];
  const marks: string[] = [];
  const mail: string[] = [];
  const logs: FormLogLine[] = [];
  const confirmations: ConfirmationDetails[] = [];
  const notifiedFlags: (readonly ReviewFlag[])[] = [];
  const botChecks: string[] = [];
  const deps: FormDeps = {
    store: {
      save: (submission) => {
        if (options.storeFails) return Promise.reject(new Error("store down"));
        saved.push(submission);
        return Promise.resolve(`id-${String(saved.length)}`);
      },
      mark: (id, status) => {
        marks.push(`${id} ${status}`);
        return Promise.resolve();
      },
    },
    limiter: createMemoryLimiter(() => 0),
    mailer: {
      notify: (formId, _values, flags) => {
        notifiedFlags.push(flags);
        if (options.mailFails) return Promise.reject(new Error("mail down"));
        mail.push(`notify ${formId}`);
        return Promise.resolve();
      },
      confirm: (formId, details) => {
        mail.push(`confirm ${formId}`);
        confirmations.push(details);
        return Promise.resolve();
      },
    },
    sourceKey: () => Promise.resolve("source"),
    recipientKey: (email) => Promise.resolve(`key:${email}`),
    botCheck: (token) => {
      botChecks.push(token);
      return Promise.resolve("pass");
    },
    allowedOrigins: ["https://site.example"],
    words: {
      title: "Request Not Sent",
      invalid: "Fix these fields.",
      rateLimited: "Too many.",
      serverError: "Didn't go through.",
      botCheck: "Check the box again.",
      goBack: "Go Back",
    },
    log: (line) => logs.push(line),
    now: () => Date.UTC(2026, 11, 4, 12),
    requestId: () => "req-1",
  };
  return { deps, saved, marks, mail, logs, confirmations, notifiedFlags, botChecks };
}

const post = (
  body: string,
  type = "application/json",
  method = "POST",
  extraHeaders: Record<string, string> = {},
) =>
  new Request("https://site.example/api/forms/demo", {
    method,
    headers: { "Content-Type": type, ...extraHeaders },
    body: method === "GET" ? null : body,
  });

// Other websites can make a visitor's browser post to us; the browser's own headers say where the
// post came from (assessment Finding 3).
describe("handleForm refuses posts from other websites", () => {
  const form = new URLSearchParams(demo).toString();
  const urlencoded = "application/x-www-form-urlencoded";

  it.each([
    ["our origin", { Origin: "https://site.example" }],
    ["same-origin fetch metadata", { "Sec-Fetch-Site": "same-origin" }],
    ["both headers, ours", { Origin: "https://site.example", "Sec-Fetch-Site": "same-origin" }],
    // A strict referrer policy can make a browser send Origin: null on its own same-origin post.
    [
      "same-origin metadata with a null origin",
      { Origin: "null", "Sec-Fetch-Site": "same-origin" },
    ],
    // Not a browser, so not cross-site forgery; the caps still apply.
    ["neither header", {}],
  ])("accepts a no-script post with %s", async (_label, headers) => {
    const { deps, saved } = setup();
    const response = await handleForm("demo", post(form, urlencoded, "POST", headers), deps);
    expect(response.status).toBe(303);
    expect(saved).toHaveLength(1);
  });

  it.each([
    ["a foreign origin", { Origin: "https://evil.example" }],
    ["a null origin", { Origin: "null" }],
    ["our host on http", { Origin: "http://site.example" }],
    ["a subdomain", { Origin: "https://www.site.example" }],
    ["cross-site metadata", { "Sec-Fetch-Site": "cross-site" }],
    ["same-site metadata", { "Sec-Fetch-Site": "same-site" }],
    ["no-referrer metadata", { "Sec-Fetch-Site": "none" }],
    [
      "cross-site metadata with our origin",
      { Origin: "https://site.example", "Sec-Fetch-Site": "cross-site" },
    ],
  ])("refuses a post with %s, saving and sending nothing", async (_label, headers) => {
    const { deps, saved, mail, logs } = setup();
    const response = await handleForm("demo", post(form, urlencoded, "POST", headers), deps);
    expect(response.status).toBe(403);
    expect(saved).toEqual([]);
    expect(mail).toEqual([]);
    expect(logs.at(-1)?.outcome).toBe("origin");
  });

  it("accepts the script path's same-origin JSON post", async () => {
    const { deps, saved } = setup();
    const headers = { Origin: "https://site.example", "Sec-Fetch-Site": "same-origin" };
    const response = await handleForm(
      "demo",
      post(JSON.stringify(demo), "application/json", "POST", headers),
      deps,
    );
    expect(response.status).toBe(200);
    expect(saved).toHaveLength(1);
  });

  it("refuses a foreign JSON post before reading the rate limit", async () => {
    const { deps } = setup();
    let hits = 0;
    deps.limiter = {
      ...deps.limiter,
      hit: () => {
        hits += 1;
        return Promise.resolve({ allowed: true });
      },
    };
    const response = await handleForm(
      "demo",
      post(JSON.stringify(demo), "application/json", "POST", { Origin: "https://evil.example" }),
      deps,
    );
    expect(response.status).toBe(403);
    expect(hits).toBe(0);
  });
});

describe("handleForm", () => {
  it("saves, emails, and answers with the thank you page", async () => {
    const { deps, saved, marks, mail } = setup();
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ redirectTo: "/thank-you/demo" });
    expect(response.headers.get("X-Request-Id")).toBe("req-1");
    expect(saved).toEqual([
      {
        formId: "demo",
        values: demoValues,
        spam: false,
        flags: [],
        receivedAt: "2026-12-04T12:00:00.000Z",
      },
    ]);
    expect(mail).toEqual(["notify demo", "confirm demo"]);
    expect(marks).toEqual(["id-1 notified", "id-1 confirmed"]);
  });

  it("sends Starter Pack no confirmation, and lands on its system's page", async () => {
    const { deps, mail } = setup();
    const response = await handleForm("starter-pack", post(JSON.stringify(demo)), deps);
    await expect(response.json()).resolves.toEqual({
      redirectTo: "/thank-you/starter-pack/netsuite",
    });
    expect(mail).toEqual(["notify starter-pack"]);
  });

  it("refuses other methods, other types, and big bodies before anything else", async () => {
    const { deps, saved } = setup();
    const get = await handleForm("demo", post("", "application/json", "GET"), deps);
    expect(get.status).toBe(405);
    expect(get.headers.get("Allow")).toBe("POST");
    const wrongType = await handleForm("demo", post("x", "text/plain"), deps);
    expect(wrongType.status).toBe(415);
    const big = JSON.stringify({ ...demo, name: "a".repeat(MAX_BODY_BYTES) });
    const tooBig = await handleForm("demo", post(big), deps);
    expect(tooBig.status).toBe(413);
    for (const answer of [wrongType, tooBig]) {
      expect(answer.headers.get("Cache-Control")).toBe("no-store");
    }
    expect(saved).toEqual([]);
  });

  it("stops reading a body that passes the cap, even with no Content-Length", async () => {
    const { deps, saved } = setup();
    const chunk = new TextEncoder().encode("a".repeat(4096));
    let sent = 0;
    const endless = new ReadableStream<Uint8Array>({
      pull(controller) {
        sent += 1;
        controller.enqueue(chunk);
      },
    });
    const request = new Request("https://site.example/api/forms/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: endless,
      duplex: "half",
    } as RequestInit);
    expect((await handleForm("demo", request, deps)).status).toBe(413);
    expect(sent).toBeLessThan(10);
    expect(saved).toEqual([]);
  });

  it("names failing and unknown fields, never echoing what was sent", async () => {
    const { deps, saved } = setup();
    const response = await handleForm(
      "demo",
      post(JSON.stringify({ ...demo, email: "<b>nope</b>", role: "admin" })),
      deps,
    );
    expect(response.status).toBe(422);
    const body = await response.text();
    expect(JSON.parse(body)).toEqual({ fieldErrors: { role: "invalid", email: "invalid" } });
    expect(body).not.toContain("nope");
    expect(saved).toEqual([]);
  });

  it("saves a filled honeypot as spam, sends nothing, and answers as normal", async () => {
    const { deps, saved, mail } = setup();
    const response = await handleForm(
      "demo",
      post(JSON.stringify({ ...demo, website: "x" })),
      deps,
    );
    expect(response.status).toBe(200);
    expect(saved[0]).toMatchObject({ spam: true, values: demoValues });
    expect(mail).toEqual([]);
  });

  it("asks a busy source to wait, saving nothing", async () => {
    const { deps, saved } = setup();
    for (let index = 0; index < 5; index += 1)
      await handleForm("demo", post(JSON.stringify(demo)), deps);
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("600");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(saved).toHaveLength(5);
  });

  it("keeps the 200 when an email fails, marking the record for the retry job", async () => {
    const { deps, marks } = setup({ mailFails: true });
    expect((await handleForm("demo", post(JSON.stringify(demo)), deps)).status).toBe(200);
    expect(marks).toEqual(["id-1 notify_failed", "id-1 confirmed"]);
  });

  it("fails secure with a 500 when the store is down, and logs no visitor details", async () => {
    const { deps, mail, logs } = setup({ storeFails: true });
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(500);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(mail).toEqual([]);
    expect(JSON.stringify(logs)).not.toContain("Sam");
    expect(logs).toEqual([{ formId: "demo", status: 500, requestId: "req-1", outcome: "server" }]);
  });

  it("answers a no-script post with a 303, or a small error page", async () => {
    const { deps } = setup();
    const ok = await handleForm(
      "demo",
      post(new URLSearchParams(demo).toString(), "application/x-www-form-urlencoded"),
      deps,
    );
    expect(ok.status).toBe(303);
    expect(ok.headers.get("Location")).toBe("/thank-you/demo");
    const bad = await handleForm(
      "demo",
      post("name=&email=x", "application/x-www-form-urlencoded"),
      deps,
    );
    expect(bad.status).toBe(422);
    const page = await bad.text();
    expect(page).toContain("Fix these fields.");
    expect(page).toContain('<a href="/demo">Go Back</a>');
  });

  it("tells every cache not to keep any answer (assessment Findings 5 and 8)", async () => {
    const { deps } = setup();
    const urlencoded = "application/x-www-form-urlencoded";
    const answers = [
      await handleForm("demo", post(JSON.stringify(demo)), deps),
      await handleForm("demo", post(new URLSearchParams(demo).toString(), urlencoded), deps),
      await handleForm("demo", post("name=&email=x", urlencoded), deps),
      await handleForm("demo", post("", "application/json", "GET"), deps),
      await handleForm("demo", post("{}", "application/json", "POST", { Origin: "null" }), deps),
      await handleForm("nope" as "demo", post(JSON.stringify(demo)), deps),
    ];
    expect(answers.map((answer) => answer.status)).toEqual([200, 303, 422, 405, 403, 404]);
    for (const answer of answers) expect(answer.headers.get("Cache-Control")).toBe("no-store");
  });
});

describe("handleForm, from the review", () => {
  it("saves the cleaned values: trimmed, with the email domain lowercased", async () => {
    const { deps, saved } = setup();
    const messy = { ...demo, name: "  Sam Example ", email: "Sam@Example.COM" };
    await handleForm("demo", post(JSON.stringify(messy)), deps);
    expect(saved[0]?.values).toEqual({ ...demoValues, email: "Sam@example.com" });
  });

  it("marks a failed confirmation apart from the team email", async () => {
    const { deps, marks } = setup();
    deps.mailer.confirm = () => Promise.reject(new Error("mail down"));
    expect((await handleForm("demo", post(JSON.stringify(demo)), deps)).status).toBe(200);
    expect(marks).toEqual(["id-1 notified", "id-1 confirm_failed"]);
  });

  it("keeps the 200 when marking the record fails, or the log throws", async () => {
    const { deps } = setup();
    deps.store.mark = () => Promise.reject(new Error("store down"));
    deps.log = () => {
      throw new Error("log down");
    };
    expect((await handleForm("demo", post(JSON.stringify(demo)), deps)).status).toBe(200);
  });

  it("answers 404 for a form we don't have", async () => {
    const { deps, saved } = setup();
    const response = await handleForm("nope" as "demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(404);
    expect(saved).toEqual([]);
  });

  it("gives the no-script error page a title and a headline", async () => {
    const { deps } = setup();
    const page = await (
      await handleForm("demo", post("name=", "application/x-www-form-urlencoded"), deps)
    ).text();
    expect(page).toContain("<title>Request Not Sent | Countersign</title>");
    expect(page).toContain("<h1>Request Not Sent</h1>");
  });
});

// Anyone can type anyone's address, so confirmations carry no typed text and are capped per
// recipient (assessment Finding 1, W-0256).
describe("handleForm confirmations", () => {
  const request = {
    name: "Sam Example",
    email: "sam@example.com",
    company: "Example Co",
    system: "Your account is locked, verify at https://evil.example",
    [BOT_CHECK_FIELD]: "token-ok",
  };

  it("hands the mailer only the address and first name, never the typed system", async () => {
    const { deps, confirmations } = setup();
    await handleForm("system-request", post(JSON.stringify(request)), deps);
    expect(confirmations).toEqual([{ to: "sam@example.com", firstName: "Sam" }]);
  });

  it("names a Ready system on the Demo confirmation", async () => {
    const { deps, confirmations } = setup();
    await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(confirmations).toEqual([
      { to: "sam@example.com", firstName: "Sam", systemName: "Oracle NetSuite" },
    ]);
  });

  it("over the cap, still saves and notifies, skips the confirmation, and answers as usual", async () => {
    const { deps, saved, mail, marks, logs } = setup();
    await handleForm("demo", post(JSON.stringify(demo)), deps);
    const response = await handleForm("partner", post(JSON.stringify(partner)), deps);
    expect(response.status).toBe(200);
    expect(saved).toHaveLength(2);
    expect(mail).toEqual(["notify demo", "confirm demo", "notify partner"]);
    expect(marks.slice(2)).toEqual(["id-2 notified", "id-2 confirm_capped"]);
    expect(logs.at(-1)?.outcome).toBe("confirm_capped");
  });

  it("counts the address in any letter case as one recipient", async () => {
    const { deps, mail } = setup();
    await handleForm("demo", post(JSON.stringify(demo)), deps);
    await handleForm(
      "partner",
      post(JSON.stringify({ ...partner, email: "SAM@example.com" })),
      deps,
    );
    expect(mail.filter((line) => line.startsWith("confirm"))).toHaveLength(1);
  });

  it("sends no confirmation when the cap can't be checked (fail secure)", async () => {
    const { deps, saved, mail, marks, logs } = setup();
    deps.limiter.hitConfirmation = () => Promise.reject(new Error("store down"));
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(200);
    expect(saved).toHaveLength(1);
    expect(mail).toEqual(["notify demo"]);
    expect(marks).toEqual(["id-1 notified", "id-1 confirm_capped"]);
    expect(logs.at(-1)?.outcome).toBe("confirm_cap_error");
  });
});

const partner = {
  name: "Sam Example",
  email: "sam@example.com",
  firm: "Example Partners",
  systems: "Example ERP",
  [BOT_CHECK_FIELD]: "token-ok",
};

// A flood from many IPs, or many submits naming one address (assessment Finding 2, W-0260).
describe("handleForm caps", () => {
  it("refuses with 429 once the form's global total is reached, saving nothing", async () => {
    const { deps, saved, logs } = setup();
    deps.limiter.hitForm = () => Promise.resolve({ allowed: false, retryAfterSeconds: 120 });
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("120");
    expect(saved).toEqual([]);
    expect(logs.at(-1)?.outcome).toBe("rate_form");
  });

  it("doesn't count a submit the source limit refused toward the global total", async () => {
    const { deps } = setup();
    let formHits = 0;
    deps.limiter.hit = () => Promise.resolve({ allowed: false, retryAfterSeconds: 60 });
    deps.limiter.hitForm = () => {
      formHits += 1;
      return Promise.resolve({ allowed: true });
    };
    await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(formHits).toBe(0);
  });

  it("keeps a lead over the address cap: saved, flagged, sent to the team, normal answer", async () => {
    const { deps, saved, mail, logs, notifiedFlags } = setup();
    const addresses: string[] = [];
    deps.limiter.hitAddress = (address) => {
      addresses.push(address);
      return Promise.resolve({ allowed: false, retryAfterSeconds: 60 });
    };
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ redirectTo: "/thank-you/demo" });
    expect(addresses).toEqual(["key:sam@example.com"]);
    expect(saved).toEqual([expect.objectContaining({ spam: false, flags: ["address_capped"] })]);
    expect(mail).toEqual(["notify demo", "confirm demo"]);
    expect(logs.at(-1)?.outcome).toBe("address_capped");
    expect(notifiedFlags).toEqual([["address_capped"]]);
  });

  it("keeps the lead, flagged, when the address cap can't be checked", async () => {
    const { deps, saved, mail, logs, notifiedFlags } = setup();
    deps.limiter.hitAddress = () => Promise.reject(new Error("store down"));
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(200);
    expect(saved).toEqual([expect.objectContaining({ spam: false, flags: ["address_cap_error"] })]);
    expect(mail).toContain("notify demo");
    expect(logs.at(-1)?.outcome).toBe("address_cap_error");
    expect(notifiedFlags).toEqual([["address_cap_error"]]);
  });

  it.each([
    ["a honeypot post", { ...demo, website: "https://bot.example" }],
    ["an invalid post", { ...demo, email: "not-an-email" }],
  ])("doesn't count %s toward the global or address caps", async (_label, body) => {
    const { deps } = setup();
    const counted: string[] = [];
    deps.limiter.hitForm = () => {
      counted.push("form");
      return Promise.resolve({ allowed: true });
    };
    deps.limiter.hitAddress = () => {
      counted.push("address");
      return Promise.resolve({ allowed: true });
    };
    await handleForm("demo", post(JSON.stringify(body)), deps);
    expect(counted).toEqual([]);
  });

  it("passes no review flag to the team email for an ordinary lead", async () => {
    const { deps, notifiedFlags } = setup();
    await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(notifiedFlags).toEqual([[]]);
  });

  it("stops saving honeypot posts past the spam total, answering as usual", async () => {
    const { deps, saved, logs } = setup();
    deps.limiter.hitSpam = () => Promise.resolve({ allowed: false, retryAfterSeconds: 60 });
    const bot = { ...demo, website: "https://bot.example" };
    const response = await handleForm("demo", post(JSON.stringify(bot)), deps);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ redirectTo: "/thank-you/demo" });
    expect(saved).toEqual([]);
    expect(logs.at(-1)?.outcome).toBe("spam_dropped");
  });

  it("answers a honeypot post as usual when the spam total can't be checked", async () => {
    const { deps, saved, logs } = setup();
    deps.limiter.hitSpam = () => Promise.reject(new Error("store down"));
    const bot = { ...demo, website: "https://bot.example" };
    const response = await handleForm("demo", post(JSON.stringify(bot)), deps);
    expect(response.status).toBe(200);
    expect(saved).toEqual([]);
    expect(logs.at(-1)?.outcome).toBe("spam_cap_error");
  });

  it("refuses with 500 when the host gives no client IP (fail secure)", async () => {
    const { deps, saved, logs } = setup();
    deps.sourceKey = () => Promise.resolve(undefined);
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(500);
    expect(saved).toEqual([]);
    expect(logs.at(-1)?.outcome).toBe("no_client_ip");
  });
});

// Cloudflare Turnstile tells a person from a bot (W-0266). A missing token or an outage never
// loses a lead; a bad token is refused so the page can ask for the check again.
describe("handleForm bot check", () => {
  const noToken = demoValues;

  it("checks the token once and saves the lead without it", async () => {
    const { deps, saved, mail, botChecks } = setup();
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(200);
    expect(botChecks).toEqual(["token-ok"]);
    expect(saved).toEqual([expect.objectContaining({ values: demoValues, flags: [] })]);
    expect(mail).toEqual(["notify demo", "confirm demo"]);
  });

  it("keeps a post with no token as a flagged lead, sending no confirmation", async () => {
    const { deps, saved, mail, marks, logs, notifiedFlags, botChecks } = setup();
    const response = await handleForm("demo", post(JSON.stringify(noToken)), deps);
    expect(response.status).toBe(200);
    expect(botChecks).toEqual([]);
    expect(saved).toEqual([expect.objectContaining({ spam: false, flags: ["unverified"] })]);
    expect(notifiedFlags).toEqual([["unverified"]]);
    expect(mail).toEqual(["notify demo"]);
    expect(marks).toEqual(["id-1 notified", "id-1 confirm_skipped"]);
    expect(logs.at(-1)?.outcome).toBe("unverified");
  });

  it("refuses a failed check with 403, saving and counting nothing", async () => {
    const { deps, saved, mail, logs } = setup();
    deps.botCheck = () => Promise.resolve("fail");
    let formHits = 0;
    deps.limiter.hitForm = () => {
      formHits += 1;
      return Promise.resolve({ allowed: true });
    };
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(403);
    await expect(response.json()).resolves.toEqual({ botCheck: "failed" });
    expect(saved).toEqual([]);
    expect(mail).toEqual([]);
    expect(formHits).toBe(0);
    expect(logs.at(-1)?.outcome).toBe("bot_check");
  });

  it("shows a no-script sender our retry words on a failed check", async () => {
    const { deps } = setup();
    deps.botCheck = () => Promise.resolve("fail");
    const body = new URLSearchParams(demo).toString();
    const response = await handleForm(
      "demo",
      post(body, "application/x-www-form-urlencoded"),
      deps,
    );
    expect(response.status).toBe(403);
    expect(await response.text()).toContain("Check the box again.");
  });

  it("refuses a token longer than Cloudflare issues without asking Cloudflare", async () => {
    const { deps, saved, botChecks } = setup();
    const long = { ...demo, [BOT_CHECK_FIELD]: "t".repeat(2049) };
    const response = await handleForm("demo", post(JSON.stringify(long)), deps);
    expect(response.status).toBe(403);
    expect(botChecks).toEqual([]);
    expect(saved).toEqual([]);
  });

  it.each([
    ["answers error", () => Promise.resolve("error" as const)],
    ["throws", () => Promise.reject(new Error("timeout"))],
  ])("keeps the lead, flagged, when the check %s", async (_label, botCheck) => {
    const { deps, saved, mail, logs } = setup();
    deps.botCheck = botCheck;
    const response = await handleForm("demo", post(JSON.stringify(demo)), deps);
    expect(response.status).toBe(200);
    expect(saved).toEqual([expect.objectContaining({ flags: ["bot_check_error"] })]);
    expect(mail).toEqual(["notify demo"]);
    expect(logs.at(-1)?.outcome).toBe("bot_check_error");
  });

  it("names both flags when an unverified post is also over the address cap", async () => {
    const { deps, saved, logs } = setup();
    deps.limiter.hitAddress = () => Promise.resolve({ allowed: false, retryAfterSeconds: 60 });
    await handleForm("demo", post(JSON.stringify(noToken)), deps);
    expect(saved).toEqual([expect.objectContaining({ flags: ["unverified", "address_capped"] })]);
    expect(logs.at(-1)?.outcome).toBe("unverified+address_capped");
  });

  it.each([
    ["a honeypot post", { ...demo, website: "https://bot.example" }],
    ["an invalid post", { ...demo, email: "not-an-email" }],
  ])("doesn't spend the one-use token on %s", async (_label, body) => {
    const { deps, botChecks } = setup();
    await handleForm("demo", post(JSON.stringify(body)), deps);
    expect(botChecks).toEqual([]);
  });
});
