// Builds one internal results-call deck per Ready ERP for the free access risk check (W-0099).
// Input: deck_data.json, the 20 key risks per ERP pulled read-only from each v1.0 client copy.
// Usage: node build_results_decks.js <deck_data.json> <output folder>
"use strict";

const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

// Ink and Brass palette (website W-0002). Brass sits on ink only; brass dark on light backgrounds.
const THEME = {
  name: "Countersign Ink and Brass",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "14213D", lt1: "FFFFFF", dk2: "3A4660", lt2: "F7F5F0",
    accent1: "B8892B", accent2: "8C6A1E", accent3: "A23B2A", accent4: "C27A1A",
    accent5: "5B6B8C", accent6: "E9E4D8", hlink: "8C6A1E", folHlink: "5B6B8C",
  },
};

// Hex copies for the few options that take hex only.
const HEX = { ink: "14213D", paper: "F7F5F0", line: "D9D3C4", critical: "A23B2A", high: "C27A1A" };

const ERPS = {
  netsuite: {
    label: "NetSuite", full: "Oracle NetSuite", file: "access-risk-check-results-netsuite.pptx",
    ruleset: "NetSuite Standard Ruleset v1.0", release: "NetSuite 2026.2", roleWord: "role",
    groups: [
      { title: "Procure to Pay, and Treasury and Cash", rows: [["Procure to Pay", [6, 7, 8]], ["Treasury and Cash", [9]]] },
      { title: "Procure to Pay: SoD Conflicts", rows: [["Procure to Pay", [13, 14, 15, 16, 17]]] },
      { title: "Record to Report, and Hire to Retire", rows: [["Record to Report", [10, 11, 19, 20]], ["Hire to Retire", [12]]] },
      { title: "IT and Access Administration", rows: [["IT and Access Administration", [1, 2, 3, 4, 5, 18]]] },
    ],
  },
  "sap-concur": {
    label: "SAP Concur", full: "SAP Concur", file: "access-risk-check-results-sap-concur.pptx",
    ruleset: "SAP Concur Standard Ruleset v1.0", release: "SAP Concur 2026.11", roleWord: "role",
    groups: [
      { title: "Procure to Pay, and Record to Report", rows: [["Procure to Pay", [6, 8]], ["Record to Report", [10]]] },
      { title: "Procure to Pay: SoD Conflicts", rows: [["Procure to Pay", [13, 15, 16, 17, 19]]] },
      { title: "Expense to Reimburse", rows: [["Expense to Reimburse", [7, 9, 12, 14, 20]]] },
      { title: "IT and Access Administration", rows: [["IT and Access Administration", [1, 2, 3, 11, 4, 5, 18]]] },
    ],
  },
  "fusion-cloud": {
    label: "Oracle Fusion Cloud", full: "Oracle Fusion Cloud", file: "access-risk-check-results-fusion-cloud.pptx",
    ruleset: "Oracle Fusion Cloud Standard Ruleset v1.0", release: "Oracle Fusion Cloud 26D", roleWord: "job role",
    groups: null, // same as NetSuite
  },
  "business-central": {
    label: "Business Central", full: "Microsoft Dynamics 365 Business Central",
    file: "access-risk-check-results-business-central.pptx",
    ruleset: "Business Central Standard Ruleset v1.0", release: "Business Central 29.2 (W1)", roleWord: "permission set",
    groups: null, // same as NetSuite
  },
};
ERPS["fusion-cloud"].groups = ERPS.netsuite.groups;
ERPS["business-central"].groups = ERPS.netsuite.groups;

// Shared rule names by slot, from NetSuite (the method reference), for the stand-in notes.
let SHARED = {};

const FOOTER = "Countersign  |  Internal: shown on the call only, never sent";

function defineLayouts(pres, C) {
  pres.defineSlideMaster({
    title: "Dark Title",
    background: { color: C.text1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 8.8, h: 1.2, fontSize: 40, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 2.95, w: 8.8, h: 1.3, fontSize: 18, color: C.background2, valign: "top", align: "left", margin: 0 }, text: "" } },
      { text: { text: FOOTER, options: { x: 0.6, y: 5.0, w: 8.8, h: 0.3, fontSize: 10, color: C.accent1, margin: 0 } } },
    ],
  });
  pres.defineSlideMaster({
    title: "Light Content",
    background: { color: C.background1 },
    margin: [0.5, 0.5, 0.6, 0.5],
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9.0, h: 0.75, fontSize: 28, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { text: { text: FOOTER, options: { x: 0.5, y: 5.2, w: 7.5, h: 0.25, fontSize: 10, color: C.text2, margin: 0 } } },
    ],
    slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.25, fontSize: 10, color: HEX.ink, align: "right" },
  });
}

function rankColor(C, rank) {
  return rank === "Critical" ? C.accent3 : rank === "High" ? C.accent4 : C.text2;
}

function titleSlide(pres, erp) {
  const s = pres.addSlide({ masterName: "Dark Title", sectionTitle: "Opening" });
  s.addText(`${erp.label} Access Risk Check`, { placeholder: "title" });
  s.addText([
    { text: "Results call for [Company Name]", options: { breakLine: true } },
    { text: "[Call date]  |  [Presenter name and title]", options: { fontSize: 14 } },
  ], { placeholder: "body" });
  s.addNotes(
    "Thank them for the export. Set the agenda for the 30 minutes: how the check works, their counts across the 20 key risks, " +
    "what a plan adds, and next steps. This deck is internal: share the screen only, never send the file."
  );
}

function howItWorks(pres, C, erp) {
  const s = pres.addSlide({ masterName: "Light Content", sectionTitle: "How the Check Works" });
  s.addText("How the Check Works", { placeholder: "title" });
  const steps = [
    ["1", "You Exported", `Your ${erp.label} users, ${erp.roleWord}s, and entitlements, sent through our secure upload link.`],
    ["2", "We Ran 20 Key Risks", `12 sensitive access risks and 8 SoD conflicts from the ${erp.ruleset} (${erp.release}).`],
    ["3", "We Counted", "How many of your users and roles hold Critical and High risk access across the 20."],
    ["4", "You Get a Summary", "A short summary of the counts, with no user or role names. We delete your export and results within 60 days."],
  ];
  const w = 2.05, gap = 0.27, y = 1.35, h = 3.4;
  steps.forEach(([n, head, body], i) => {
    const x = 0.5 + i * (w + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: `Step ${n} card` });
    s.addShape(pres.shapes.OVAL, { x: x + 0.2, y: y + 0.25, w: 0.6, h: 0.6, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: `Step ${n} circle` });
    s.addText(n, { x: x + 0.2, y: y + 0.25, w: 0.6, h: 0.6, fontSize: 20, bold: true, color: C.accent1, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addText(head, { x: x + 0.2, y: y + 1.0, w: w - 0.4, h: 0.6, fontSize: 16, bold: true, color: C.text1, valign: "top", margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(body, { x: x + 0.2, y: y + 1.6, w: w - 0.4, h: 1.7, fontSize: 13, color: C.text2, valign: "top", margin: 0, isTextBox: true });
  });
  s.addNotes(
    `The check runs against the finished, signed-off ${erp.ruleset}, covering ${erp.release}. ` +
    "We picked 20 risks that read much the same in every ERP, so the result is easy to compare. " +
    "The summary we send afterward holds counts only. We delete the export and the results within 60 days of the upload, sooner on request."
  );
}

function atAGlance(pres, C, erp) {
  const s = pres.addSlide({ masterName: "Light Content", sectionTitle: "Your Results" });
  s.addText("Your Results at a Glance", { placeholder: "title" });
  const stats = [
    ["Users", "Critical", "holding at least one Critical risk"],
    ["Users", "High", "holding at least one High risk"],
    ["Roles", "Critical", "granting at least one Critical risk"],
    ["Roles", "High", "granting at least one High risk"],
  ];
  const w = 2.05, gap = 0.27, y = 1.35, h = 2.5;
  stats.forEach(([who, rank, label], i) => {
    const x = 0.5 + i * (w + gap);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: C.background2 }, line: { color: C.background2 }, objectName: `${who} ${rank} card` });
    s.addText(rank, { x: x + 0.2, y: y + 0.2, w: w - 0.4, h: 0.35, fontSize: 14, bold: true, color: rankColor(C, rank), margin: 0, isTextBox: true });
    s.addText("[#]", { x: x + 0.2, y: y + 0.6, w: w - 0.4, h: 0.9, fontSize: 48, bold: true, color: C.text1, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText([{ text: who, options: { bold: true, breakLine: true } }, { text: label }], { x: x + 0.2, y: y + 1.5, w: w - 0.4, h: 0.85, fontSize: 13, color: C.text2, valign: "top", margin: 0, isTextBox: true });
  });
  s.addText(`Out of [#] users and [#] ${erp.roleWord}s in your export, across the 20 key risks.`, {
    x: 0.5, y: 4.1, w: 9.0, h: 0.5, fontSize: 14, color: C.text1, margin: 0, isTextBox: true,
  });
  s.addNotes(
    "Fill in the four counts and the export totals before the call. Lead with the Critical numbers. " +
    "A user who holds both a Critical and a High risk shows in both counts. Next slides go cycle by cycle."
  );
}

function overview(pres, C, erp, items) {
  const s = pres.addSlide({ masterName: "Light Content", sectionTitle: "The 20 Key Risks" });
  s.addText("The 20 Key Risks, by Business Cycle", { placeholder: "title" });
  const groups = [];
  erp.groups.forEach((g) => g.rows.forEach(([name, slots]) => {
    let grp = groups.find((x) => x.name === name);
    if (!grp) { grp = { name, sa: 0, sod: 0 }; groups.push(grp); }
    slots.forEach((n) => { if (items[n].type === "SoD") grp.sod += 1; else grp.sa += 1; });
  }));
  const rows = [[
    { text: "Business cycle", options: { bold: true, color: C.background1, fill: { color: C.text1 } } },
    { text: "Sensitive access", options: { bold: true, color: C.background1, fill: { color: C.text1 }, align: "center" } },
    { text: "SoD conflicts", options: { bold: true, color: C.background1, fill: { color: C.text1 }, align: "center" } },
    { text: "Total", options: { bold: true, color: C.background1, fill: { color: C.text1 }, align: "center" } },
  ]];
  groups.forEach((g) => rows.push([
    { text: g.name, options: { bold: true, color: C.text1 } },
    { text: String(g.sa), options: { align: "center", color: C.text1 } },
    { text: String(g.sod), options: { align: "center", color: C.text1 } },
    { text: String(g.sa + g.sod), options: { align: "center", bold: true, color: C.text1 } },
  ]));
  rows.push([
    { text: "All 20", options: { bold: true, color: C.text1, fill: { color: C.background2 } } },
    { text: "12", options: { align: "center", bold: true, color: C.text1, fill: { color: C.background2 } } },
    { text: "8", options: { align: "center", bold: true, color: C.text1, fill: { color: C.background2 } } },
    { text: "20", options: { align: "center", bold: true, color: C.text1, fill: { color: C.background2 } } },
  ]);
  s.addTable(rows, { x: 0.5, y: 1.3, w: 5.6, colW: [2.6, 1.1, 1.0, 0.9], fontSize: 13, rowH: 0.42, border: { type: "solid", pt: 0.75, color: HEX.line }, valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.5, y: 1.3, w: 3.0, h: 2.94, rectRadius: 0.08, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: "Why these 20 card" });
  s.addText([
    { text: "Why These 20", options: { bold: true, fontSize: 16, color: C.accent1, fontFace: THEME.headFontFace, breakLine: true, paraSpaceAfter: 6 } },
    { text: erp.label === "SAP Concur" ? "Each one reads much the same in every system: who can change vendors, pay vendors, approve their own expenses or invoices, or grant themselves access." : "Each one reads much the same in every ERP: who can change vendor bank details, pay vendors, post journals, or grant themselves access.", options: { fontSize: 13, color: C.background1 } },
  ], { x: 6.75, y: 1.5, w: 2.5, h: 2.6, valign: "top", margin: 0, isTextBox: true });
  const concur = erp.label === "SAP Concur"
    ? " Concur has no general ledger, treasury, or HR records, so 8 of the 20 are Concur's own expense and invoice risks in the same slots."
    : "";
  s.addNotes(`Twelve sensitive access risks and eight SoD conflicts, grouped by business cycle.${concur} Every one is Critical or High in the ${erp.ruleset}.`);
}

function riskSlide(pres, C, erp, items, group) {
  const s = pres.addSlide({ masterName: "Light Content", sectionTitle: "The 20 Key Risks" });
  s.addText(group.title, { placeholder: "title" });
  const head = (t, align) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text1 }, align: align || "left" } });
  const rows = [[head("#", "center"), head("Risk"), head("Type"), head("Ranking"), head("Users", "center"), head("Roles", "center")]];
  const notes = [];
  const multi = group.rows.length > 1;
  group.rows.forEach(([name, slots]) => {
    if (multi) {
      rows.push([{ text: name, options: { colspan: 6, bold: true, color: C.text1, fill: { color: C.background2 }, fontSize: 11 } }]);
    }
    slots.forEach((n) => {
      const it = items[n];
      rows.push([
        { text: String(n), options: { align: "center", color: C.text2 } },
        { text: [
          { text: it.name, options: { bold: true, color: C.text1, breakLine: true } },
          { text: it.id, options: { fontSize: 10, color: C.text2 } },
        ] },
        { text: it.type === "SoD" ? "SoD conflict" : "Sensitive access", options: { color: C.text2 } },
        { text: it.rank, options: { bold: true, color: rankColor(C, it.rank) } },
        { text: "[#]", options: { align: "center", color: C.text1 } },
        { text: "[#]", options: { align: "center", color: C.text1 } },
      ]);
      const standin = it.standin ? ` (Stand-in for ${SHARED[n]} (${it.shared}), which ${erp.label} has no close match for.)` : "";
      notes.push(`#${n} ${it.name} (${it.id}), ${it.rank}.${standin} Why it matters: ${it.risk}`);
    });
  });
  s.addTable(rows, {
    x: 0.5, y: 1.2, w: 9.0, colW: [0.4, 4.75, 1.3, 0.85, 0.85, 0.85],
    fontSize: 11, border: { type: "solid", pt: 0.75, color: HEX.line }, valign: "middle", margin: [0.04, 0.08, 0.04, 0.08],
  });
  s.addNotes(notes.join("\n\n"));
}

function planComparison(pres, C, erp, data) {
  const s = pres.addSlide({ masterName: "Light Content", sectionTitle: "What a Plan Adds" });
  s.addText("What a Plan Adds", { placeholder: "title" });
  const cols = [
    ["Free Access Risk Check", C.background2, C.text1, C.text2, [
      "20 key access risks",
      "Counts of users and roles holding Critical and High risk access",
      "A short summary of the counts, with no names",
      "One run on one export",
    ]],
    ["With a Plan", C.text1, C.accent1, C.background1, [
      `The full ${erp.ruleset}: ${data.n_sa} sensitive access rules and ${data.n_sod} SoD conflicts`,
      `Every user and ${erp.roleWord} behind each finding`,
      "Suggested mitigating controls for each risk",
      "A run record on every report and a management summary",
      "Every new ruleset release",
    ]],
  ];
  cols.forEach(([head, fill, headColor, bodyColor, bullets], i) => {
    const x = 0.5 + i * 4.65;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.3, w: 4.35, h: 3.6, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: `${head} card` });
    s.addText(head, { x: x + 0.3, y: 1.5, w: 3.75, h: 0.45, fontSize: 18, bold: true, color: headColor, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(bullets.map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < bullets.length - 1, paraSpaceAfter: 6 } })), {
      x: x + 0.3, y: 2.05, w: 3.75, h: 2.7, fontSize: 14, color: bodyColor, valign: "top", margin: 0, isTextBox: true,
    });
  });
  s.addNotes(
    "The free check shows the size of the problem. A plan shows exactly who holds each risk, through which " +
    `${erp.roleWord}s, and what controls would cover it. Don't quote prices here; the written quote follows a demo.`
  );
}

function exampleFinding(pres, C, erp, items) {
  const it = items[13]; // vendor master vs vendor payments: on the list in every ERP
  const s = pres.addSlide({ masterName: "Light Content", sectionTitle: "What a Plan Adds" });
  s.addText("Example: One User-Level Finding", { placeholder: "title" });
  s.addText("Synthetic data: a made-up user and made-up roles (SEC-007)", {
    x: 0.5, y: 1.0, w: 9.0, h: 0.3, fontSize: 11, italic: true, color: C.accent2, margin: 0, isTextBox: true,
  });
  const role = erp.roleWord;
  const label = (t) => ({ text: t, options: { bold: true, color: C.text2 } });
  const val = (t, extra) => ({ text: t, options: Object.assign({ color: C.text1 }, extra || {}) });
  const rows = [
    [label("User"), val("Jordan Ellery (synthetic), Accounts Payable Lead")],
    [label("Conflict"), val(`${it.name} (${it.id})`, { bold: true })],
    [label("Ranking"), val(it.rank, { bold: true, color: rankColor(C, it.rank) })],
    [label("Side A"), val(`${it.sides[0]}, through the ${role} "AP Vendor Setup (synthetic)"`)],
    [label("Side B"), val(`${it.sides[1]}, through the ${role} "AP Payments (synthetic)"`)],
    [label("Suggested mitigating controls"), val(it.mit)],
  ];
  s.addTable(rows, {
    x: 0.5, y: 1.4, w: 9.0, colW: [2.0, 7.0], fontSize: 12,
    border: { type: "solid", pt: 0.75, color: HEX.line }, fill: { color: HEX.paper }, valign: "middle", margin: [0.05, 0.1, 0.05, 0.1],
  });
  s.addNotes(
    "Everything on this slide is made up except the conflict, its ranking, and the suggested mitigating controls, which come " +
    `from the ${erp.ruleset}. A plan lists every finding like this, for every user and every ${erp.roleWord}. Never show a real prospect's names here.`
  );
}

function nextSteps(pres, C, erp) {
  const s = pres.addSlide({ masterName: "Dark Title", sectionTitle: "Next Steps" });
  s.addText("Next Steps", { x: 0.6, y: 0.6, w: 8.8, h: 0.9, fontSize: 36, bold: true, color: C.background1, fontFace: THEME.headFontFace, valign: "middle", margin: 0, isTextBox: true });
  const steps = [
    ["Your Summary", "We send a short summary of today's counts by secure link. The link works for 7 days."],
    ["Your Data", "We delete your export and these results within 60 days of the upload, on [deletion date], or sooner if you ask."],
    ["A Demo", `See the full ${erp.label} ruleset against your processes, with user-level detail and mitigating controls.`],
  ];
  steps.forEach(([head, body], i) => {
    const x = 0.6 + i * 3.0;
    s.addShape(pres.shapes.OVAL, { x, y: 1.8, w: 0.55, h: 0.55, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: `Next step ${i + 1} circle` });
    s.addText(String(i + 1), { x, y: 1.8, w: 0.55, h: 0.55, fontSize: 18, bold: true, color: C.text1, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addText(head, { x, y: 2.5, w: 2.7, h: 0.45, fontSize: 18, bold: true, color: C.background1, margin: 0, isTextBox: true, fontFace: THEME.headFontFace });
    s.addText(body, { x, y: 3.0, w: 2.7, h: 1.6, fontSize: 14, color: C.background2, valign: "top", margin: 0, isTextBox: true });
  });
  s.addNotes("Offer to book the demo while on the call. Questions after the call go to [Presenter name] at sales@[TBD domain].");
}

async function buildDeck(key, data, outDir) {
  const erp = ERPS[key];
  const items = {};
  data.items.forEach((it) => { items[it.slot] = it; });
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = `${erp.label} Access Risk Check: Results Call`;
  pres.author = "Countersign";
  const C = pres.SchemeColor;
  defineLayouts(pres, C);

  pres.addSection({ title: "Opening" });
  titleSlide(pres, erp);
  pres.addSection({ title: "How the Check Works" });
  howItWorks(pres, C, erp);
  pres.addSection({ title: "Your Results" });
  atAGlance(pres, C, erp);
  pres.addSection({ title: "The 20 Key Risks" });
  overview(pres, C, erp, items);
  erp.groups.forEach((g) => riskSlide(pres, C, erp, items, g));
  pres.addSection({ title: "What a Plan Adds" });
  planComparison(pres, C, erp, data);
  exampleFinding(pres, C, erp, items);
  pres.addSection({ title: "Next Steps" });
  nextSteps(pres, C, erp);

  const file = path.join(outDir, erp.file);
  await pres.writeFile({ fileName: file });
  await applyTheme(file, THEME);
  return file;
}

async function main() {
  const [dataPath, outDir] = process.argv.slice(2);
  if (!dataPath || !outDir) throw new Error("Usage: node build_results_decks.js <deck_data.json> <output folder>");
  const all = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  all.netsuite.items.forEach((it) => { SHARED[it.slot] = it.name; });
  SHARED[19] = "Record and Maintain Manual Journal Entries vs Approve Journal Entries";
  for (const key of Object.keys(ERPS)) {
    const used = ERPS[key].groups.flatMap((g) => g.rows.flatMap(([, slots]) => slots));
    if (new Set(used).size !== 20 || used.length !== 20) throw new Error(`${key}: slides must hold each of the 20 slots once`);
    console.log(await buildDeck(key, all[key], outDir));
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
