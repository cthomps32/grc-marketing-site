// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { useRef, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TURNSTILE_SCRIPT_URL } from "../config/site";

type Hook = typeof import("./useTurnstile").useTurnstile;

/** A stand-in for Cloudflare's widget API that records each call. */
function fakeTurnstile() {
  const calls: string[] = [];
  let token: string | null = null;
  let failWidget: () => void = () => undefined;
  let failDuringRender = false;
  const api = {
    render: (
      container: HTMLElement,
      options: { sitekey: string; theme: string; size: string; "error-callback": () => boolean },
    ) => {
      calls.push(`render ${container.id} ${options.sitekey} ${options.theme} ${options.size}`);
      failWidget = () => {
        options["error-callback"]();
      };
      if (failDuringRender) failWidget();
      return "widget-1";
    },
    fail: () => {
      failWidget();
    },
    failOnRender: () => {
      failDuringRender = true;
    },
    getResponse: () => token,
    solve: () => {
      token = "token-ok";
    },
    reset: (id: string) => calls.push(`reset ${id}`),
    remove: (id: string) => calls.push(`remove ${id}`),
  };
  return { api, calls };
}

/** A form-like box with a button that asks the widget for a new token. */
function Widget({ useWidget, siteKey }: { useWidget: Hook; siteKey: string }): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const { pending, reset } = useWidget(ref, siteKey);
  const [state, setState] = useState("");
  return (
    <>
      <div id="box" ref={ref} />
      <button type="button" onClick={reset}>
        Reset
      </button>
      <button
        type="button"
        onClick={() => {
          setState(pending() ? "pending" : "ready");
        }}
      >
        Check
      </button>
      <output>{state}</output>
    </>
  );
}

const resetWidget = () => fireEvent.click(screen.getByRole("button", { name: "Reset" }));

/** Whether the widget says a send now would be unverified. */
function pendingState(): string | null {
  fireEvent.click(screen.getByRole("button", { name: "Check" }));
  return screen.getByRole("status").textContent;
}

/** A fresh copy of the hook, so the script loader's one-time state starts empty in each test. */
async function freshHook(): Promise<Hook> {
  vi.resetModules();
  return (await import("./useTurnstile")).useTurnstile;
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(() => {
  document.head.innerHTML = "";
  delete (window as { turnstile?: unknown }).turnstile;
});
afterEach(cleanup);

describe("useTurnstile", () => {
  it("loads nothing without a site key, so the page calls no other domain", async () => {
    render(<Widget useWidget={await freshHook()} siteKey="" />);
    await flush();
    expect(document.head.querySelector("script")).toBeNull();
  });

  it("loads Cloudflare's script once, then renders the widget in the box", async () => {
    const hook = await freshHook();
    const { api, calls } = fakeTurnstile();
    render(<Widget useWidget={hook} siteKey="synthetic-site-key" />);
    const scripts = document.head.querySelectorAll("script");
    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.src).toBe(TURNSTILE_SCRIPT_URL);
    Object.assign(window, { turnstile: api });
    scripts[0]?.dispatchEvent(new Event("load"));
    await flush();
    expect(calls).toEqual(["render box synthetic-site-key light compact"]);
  });

  it("resets the widget for a new token, and removes it when the form goes", async () => {
    const hook = await freshHook();
    const { api, calls } = fakeTurnstile();
    Object.assign(window, { turnstile: api });
    const { unmount } = render(<Widget useWidget={hook} siteKey="synthetic-site-key" />);
    await flush();
    resetWidget();
    unmount();
    expect(calls).toEqual([
      "render box synthetic-site-key light compact",
      "reset widget-1",
      "remove widget-1",
    ]);
  });

  it("says the check is pending until the widget has a token", async () => {
    const hook = await freshHook();
    const { api } = fakeTurnstile();
    Object.assign(window, { turnstile: api });
    render(<Widget useWidget={hook} siteKey="synthetic-site-key" />);
    await flush();
    expect(pendingState()).toBe("pending");
    api.solve();
    expect(pendingState()).toBe("ready");
  });

  it("stops holding sends once the widget errors, so a blocked widget never stops a send", async () => {
    const hook = await freshHook();
    const { api } = fakeTurnstile();
    Object.assign(window, { turnstile: api });
    render(<Widget useWidget={hook} siteKey="synthetic-site-key" />);
    await flush();
    expect(pendingState()).toBe("pending");
    act(() => {
      api.fail();
    });
    expect(pendingState()).toBe("ready");
  });

  it("keeps a failure Cloudflare reports from inside render", async () => {
    const hook = await freshHook();
    const { api } = fakeTurnstile();
    api.failOnRender();
    Object.assign(window, { turnstile: api });
    render(<Widget useWidget={hook} siteKey="synthetic-site-key" />);
    await flush();
    expect(pendingState()).toBe("ready");
  });

  it("stays quiet when the script can't load: the post goes without a token", async () => {
    const hook = await freshHook();
    render(<Widget useWidget={hook} siteKey="synthetic-site-key" />);
    document.head.querySelector("script")?.dispatchEvent(new Event("error"));
    await flush();
    expect(() => {
      resetWidget();
    }).not.toThrow();
    expect(pendingState()).toBe("ready");
  });
});
