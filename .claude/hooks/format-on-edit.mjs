// Claude Code PostToolUse hook (W-0179): after an edit to site code, runs
// Prettier then ESLint on that one file, so problems show up at once instead of
// at commit time. Exit 2 hands ESLint's output back to Claude to fix.
import { spawnSync } from "node:child_process";
import { relative, resolve } from "node:path";

const input = JSON.parse(await new Response(process.stdin).text());
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
const filePath = String(input.tool_input?.file_path ?? "");
const relativePath = relative(projectDir, resolve(projectDir, filePath)).replaceAll("\\", "/");

const isSiteCode = /^(app|tests|scripts)\/.+\.(ts|tsx|js|mjs|css|json)$/.test(relativePath);
if (!isSiteCode) process.exit(0);

function run(script, args) {
  return spawnSync(process.execPath, [resolve(projectDir, script), ...args], {
    cwd: projectDir,
    encoding: "utf8",
  });
}

run("node_modules/prettier/bin/prettier.cjs", ["--write", "--ignore-unknown", relativePath]);
if (/\.(ts|tsx|js|mjs)$/.test(relativePath)) {
  const lint = run("node_modules/eslint/bin/eslint.js", [
    "--max-warnings",
    "0",
    "--no-warn-ignored",
    relativePath,
  ]);
  if (lint.status !== 0) {
    process.stderr.write(`ESLint found problems in ${relativePath}:\n${lint.stdout}${lint.stderr}`);
    process.exit(2);
  }
}
