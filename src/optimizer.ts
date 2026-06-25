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

interface OpenRouterResponse {
  choices: Array<{
    message: { content: string };
  }>;
}

export async function optimize(prompt: string, config: Config): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeout);

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://github.com/prompt-op/prompt-op",
        "X-Title": "prompt-op",
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
        max_tokens: 1024,
      }),
      signal: controller.signal,
    });

    if (!response.ok) return null;

    const data = (await response.json()) as OpenRouterResponse;
    return data.choices[0]?.message?.content?.trim() ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
