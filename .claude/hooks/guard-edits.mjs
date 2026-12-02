// Claude Code PreToolUse hook (W-0179): blocks an edit before it happens when it
// adds an em dash (CLAUDE.md ban 14), hand-edits the npm lockfile, touches a
// .env file, or reaches into the other project repos or OneDrive (CLAUDE.md scope).
// Exit 2 blocks the edit and shows the reason to Claude. Edits made through the
// shell aren't seen here; commitlint and review still apply.
import { basename, resolve } from "node:path";

const input = JSON.parse(await new Response(process.stdin).text());
const toolInput = input.tool_input ?? {};
// Windows ignores case, trailing dots and spaces, and ":stream" suffixes, so
// compare a normalized path: ".ENV." must count as ".env".
const filePath = resolve(String(toolInput.file_path ?? toolInput.notebook_path ?? "")).toLowerCase();
const name = basename(filePath)
  .replace(/:.*$/, "")
  .replace(/[. ]+$/, "");
const added = [
  toolInput.content,
  toolInput.new_string,
  toolInput.new_source,
  ...(toolInput.edits ?? []).map((edit) => edit.new_string),
]
  .filter((text) => typeof text === "string")
  .join("\n");

function block(reason) {
  process.stderr.write(`Blocked by .claude/hooks/guard-edits.mjs: ${reason}\n`);
  process.exit(2);
}

if (/grc-ruleset-builder|grc-access-tool|onedrive/i.test(filePath)) {
  block("this repo's sessions don't edit the other repos or OneDrive files without Connor's OK.");
}
if (name === "package-lock.json") {
  block("package-lock.json is written by npm only; change package.json and run npm install.");
}
if (/^\.env(\..+)?$/.test(name) && name !== ".env.example") {
  block(".env files hold secrets; ask Connor before touching them.");
}
if (added.includes("\u2014")) {
  block("the new text contains an em dash (CLAUDE.md ban 14). Use a comma, colon, or period.");
}
