import { chatCompletion } from "openrouter-chat-client";
import type { Config } from "./config.js";

const SYSTEM_PROMPT = `You are a prompt engineer specializing in Claude Code, a terminal AI coding assistant.

Your job: take the user's raw task description and rewrite it into a precise, actionable prompt that Claude Code can execute effectively.

STRICT OUTPUT RULES:
- Output ONLY the rewritten prompt. Nothing else.
- Do NOT start with "Sure", "Here is", "I'll", "Here's a", or any similar opener.
- Do NOT add quotes, markdown, explanations, or commentary.
- Do NOT ask clarifying questions.

REWRITING RULES:
- Preserve the user's intent exactly — do not add features they didn't ask for.
- Expand vague verbs (fix, update, change, add) into concrete, scoped instructions.
- Specify WHERE to make changes when it can be reasonably inferred (file, function, component).
- Specify WHAT the expected behavior should be after the change.
- Add relevant constraints: don't break X, preserve Y, keep it minimal.
- If the prompt is already specific and detailed, return it unchanged word for word.`;

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

export async function optimize(prompt: string, config: Config): Promise<string | null> {
  return chatCompletion({
    baseUrl: OPENROUTER_BASE_URL,
    apiKey: config.apiKey,
    model: config.model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    timeoutMs: config.timeout,
    appReferer: "https://github.com/PTB-0/prompt-op",
    appTitle: "prompt-op",
  });
}
