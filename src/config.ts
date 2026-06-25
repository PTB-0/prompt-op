import { config } from "dotenv";
import * as path from "path";
import * as os from "os";

// Global install: ~/.config/prompt-op/.env takes priority; cwd fallback for local dev
config({ path: path.join(os.homedir(), ".config", "prompt-op", ".env") });
config(); // cwd/.env (no-op if already set by the above)

export interface Config {
  apiKey: string;
  model: string;
  timeout: number;
}

export function loadConfig(): Config {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    process.stderr.write(
      "prompt-op error: OPENROUTER_API_KEY is not set.\n" +
      "Create ~/.config/prompt-op/.env and add your key.\n" +
      "Get a free key at https://openrouter.ai\n\n"
    );
    process.exit(1);
  }

  const rawTimeout = parseInt(process.env.PROMPT_OP_TIMEOUT ?? "8000", 10);

  return {
    apiKey,
    model: process.env.PROMPT_OP_MODEL ?? "meta-llama/llama-3.1-8b-instruct:free",
    timeout: isNaN(rawTimeout) || rawTimeout <= 0 ? 8000 : rawTimeout,
  };
}
