# WARN
THIS PROJECT IS FULLY CODED WITH AI BUT YES I CHECKED AND TESTED THE CODE.

# prompt-op

Optimize your Claude Code prompts with a free LLM before sending them.

```
$ prompt-op "fix the login bug"

  ────────────────────────────────────────────────
  prompt-op — optimized prompt ready
  ────────────────────────────────────────────────

  ORIGINAL
  fix the login bug

  OPTIMIZED
  In the authentication module, identify and fix the bug causing login
  failures. Check error handling in the login flow, token validation,
  and session management. Do not modify unrelated files.

  ────────────────────────────────────────────────
  [Y]es  [n]o  [e]dit  (15s timeout → Y):
```

## How it works

1. You run `prompt-op "your prompt"`
2. A free LLM on [OpenRouter](https://openrouter.ai) rewrites it to be clearer and more specific
3. You see both versions and pick one (or edit the optimized version)
4. Claude Code launches with your chosen prompt

If the optimizer is unavailable or the prompt is already good, Claude Code starts immediately without interruption.

## Quick start

```bash
npm install -g prompt-op
```

Then create a `.env` file with your [OpenRouter API key](https://openrouter.ai):

```env
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxx
```

See [SETUP.md](SETUP.md) for full installation and configuration options.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `OPENROUTER_API_KEY` | *(required)* | Free at openrouter.ai |
| `PROMPT_OP_MODEL` | `meta-llama/llama-3.1-8b-instruct:free` | Any free model on OpenRouter |
| `PROMPT_OP_TIMEOUT` | `8000` | API timeout in ms |

## License

MIT
