import { config } from "dotenv";
config();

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
      "Create a .env file based on .env.example and add your key.\n" +
      "Get a free key at https://openrouter.ai\n\n"
    );
    process.exit(1);
  }
  return {
    apiKey,
    model: process.env.PROMPT_OP_MODEL ?? "meta-llama/llama-3.1-8b-instruct:free",
    timeout: parseInt(process.env.PROMPT_OP_TIMEOUT ?? "8000", 10),
  };
}
