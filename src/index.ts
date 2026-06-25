#!/usr/bin/env node

import { spawnSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { loadConfig } from "./config.js";
import { optimize } from "./optimizer.js";
import { askChoice } from "./input.js";
import { showDiff, showError, showPassThrough, startSpinner } from "./display.js";

const MIN_PROMPT_LENGTH = 10;

const rawArgs = process.argv.slice(2);
const printMode = rawArgs.includes("--print") || rawArgs.includes("-p");
const promptArgs = rawArgs.filter((a) => a !== "--print" && a !== "-p");
const prompt = promptArgs.join(" ").trim();

if (!prompt) {
  process.stderr.write(
    printMode
      ? "Usage: prompt-op --print \"your prompt here\"\n"
      : "Usage: prompt-op \"your prompt here\"\n"
  );
  process.exit(1);
}

async function main(): Promise<void> {
  const config = loadConfig();

  if (printMode) {
    if (prompt.length < MIN_PROMPT_LENGTH) {
      process.stdout.write(prompt + "\n");
      return;
    }
    const stopSpinner = startSpinner();
    const optimized = await optimize(prompt, config);
    stopSpinner();
    process.stdout.write((optimized && optimized !== prompt ? optimized : prompt) + "\n");
    return;
  }

  if (prompt.length < MIN_PROMPT_LENGTH) {
    runClaude(prompt);
    return;
  }

  const stopSpinner = startSpinner();
  const optimized = await optimize(prompt, config);
  stopSpinner();

  if (!optimized) {
    showPassThrough("optimizer unavailable");
    runClaude(prompt);
    return;
  }

  if (optimized === prompt) {
    showPassThrough("prompt is already optimal");
    runClaude(prompt);
    return;
  }

  showDiff(prompt, optimized);

  const choice = await askChoice();
  process.stderr.write("\n");

  if (choice === "reject") {
    runClaude(prompt);
  } else if (choice === "edit") {
    const edited = openInEditor(optimized);
    runClaude(edited);
  } else {
    runClaude(optimized);
  }
}

function runClaude(text: string): void {
  const result = spawnSync("claude", [text], {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) {
    showError(`Failed to run claude: ${result.error.message}`);
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

function openInEditor(content: string): string {
  const tmpFile = path.join(os.tmpdir(), `prompt-op-${Date.now()}.txt`);
  fs.writeFileSync(tmpFile, content, "utf8");

  const editor =
    process.env.EDITOR ??
    (process.platform === "win32" ? "notepad" : "vi");

  spawnSync(editor, [tmpFile], { stdio: "inherit", shell: process.platform === "win32" });

  const edited = fs.readFileSync(tmpFile, "utf8").trim();
  fs.unlinkSync(tmpFile);
  return edited || content;
}

main().catch((err: unknown) => {
  showError(err instanceof Error ? err.message : "Unexpected error");
  runClaude(prompt);
});
