# Setup Guide

## Prerequisites

- **Node.js** 18 or later
- **pnpm** (`npm install -g pnpm`)
- **Claude Code CLI** (`claude` command available in your terminal)
- **OpenRouter account** (free) — get your API key at [openrouter.ai](https://openrouter.ai)

---

## Installation

### Option A — From npm (after publishing)

```bash
npm install -g prompt-op
```

### Option B — From source

```bash
git clone https://github.com/YOUR_USERNAME/prompt-op.git
cd prompt-op
pnpm install
pnpm build
npm link
```

---

## Configuration

Create a `.env` file in the project directory:

```bash
cp .env.example .env
```

Open `.env` and fill in your key:

```env
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxx
```

Optional overrides:

| Variable | Default | Description |
|---|---|---|
| `OPENROUTER_API_KEY` | *(required)* | Your OpenRouter API key |
| `PROMPT_OP_MODEL` | `meta-llama/llama-3.1-8b-instruct:free` | Which free model to use |
| `PROMPT_OP_TIMEOUT` | `8000` | API timeout in milliseconds |

### Finding a free model

Go to [openrouter.ai/models](https://openrouter.ai/models) and filter by **Free**. Copy the model ID and set it as `PROMPT_OP_MODEL`.

---

## Usage

```bash
prompt-op "your prompt here"
```

**What happens:**

1. Your prompt is sent to the configured free LLM via OpenRouter
2. The terminal shows the original and the optimized version side by side
3. You choose:
   - **Y** (or Enter) — use the optimized prompt with Claude Code
   - **n** — use your original prompt with Claude Code
   - **e** — open the optimized prompt in your `$EDITOR`, then send the edited version

**If the optimizer is unavailable** (timeout, rate limit, no internet), the original prompt is used automatically — no interruption.

**If the prompt is already optimal** (LLM returns it unchanged), Claude Code launches immediately without asking.

---

## Examples

```bash
# Vague prompt — gets expanded
prompt-op "fix the bug"

# Already specific — passes through silently
prompt-op "In src/api/users.ts, the getUserById function throws when id is null. Add a guard that returns null instead of throwing."
```

---

## Uninstall

```bash
# If installed via npm link
npm unlink -g prompt-op

# If installed via npm install -g
npm uninstall -g prompt-op
```
