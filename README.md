# enhance (`/enc` | `/enhance`)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Type: Zero-Code Skill](https://img.shields.io/badge/Type-Zero--Code%20Skill-green.svg)](skills/enhance/SKILL.md)
[![Models: Multi-AI](https://img.shields.io/badge/Models-Claude%20%7C%20Codex%20%7C%20Cursor%20%7C%20Antigravity%20%7C%20Grok%20%7C%20More-orange.svg)](#supported-models--domains)
[![Token Overhead: Ultra-Low](https://img.shields.io/badge/Token%20Overhead-Ultra--Low-purple.svg)](#token-optimization)

A lightweight, zero-code AI skill that upgrades rough prompts right inside your active chat before your AI runs them.

Both **`/enc`** and **`/enhance`** are included as separate skill entries, so **both appear in your `/` autocomplete menu** and run the exact same workflow. Your own AI tightens your prompt using the conversation you are already in, shapes it for its own model family or media generator, and asks permission with **4 options** before touching anything.

Works for **normal Q&A**, **coding & UI**, **agentic workflows**, **image generation**, **video generation**, and **audio/music/voice**.

---

## Table of Contents

- [How Prompts Actually Work](#how-prompts-actually-work)
- [Installation (Every Tool & OS)](#installation-every-tool--os)
- [Usage](#usage)
- [Real-World Before vs. After Examples](#real-world-before-vs-after-examples)
- [Token Optimization](#token-optimization)
- [How `enhance` Compares](#how-enhance-compares)
- [Supported Models & Domains](#supported-models--domains)
- [Proof: Research, Official Docs & Videos](#proof-research-official-docs--videos)
- [Live Proof](#live-proof)
- [Repository Layout](#repository-layout)
- [Contributing & License](#contributing--license)

---

## How Prompts Actually Work

An AI model predicts the next token from the context you give it. When a prompt is vague, the model fills in every missing choice with a generic average:

1. **Missing specifics** lead to wrong assumptions, missing edge cases, and extra fix-it turns.
2. **Wrong structure for the model** hurts accuracy—even when the words mean the exact same thing.
3. **Wrong vocabulary for the domain** weakens output (wrapping a Midjourney prompt in XML hurts quality, while giving Claude XML sections helps).
4. **Filler words waste context** without adding information.

`enhance` solves all four inside the chat you already have open—without sending your message to an external website or adding clarifying-question loops.

---

## Installation (Every Tool & OS)

> **Important:** After installing, **completely close and reopen your IDE or AI app** (do not just open a new tab). Most tools only scan their skills folder at startup—restarting is required for `/enc` and `/enhance` to show up in the `/` autocomplete menu.

### Recommended One-Line Install (`npx skills`)
Works the same on **Windows, macOS, and Linux**. Installs both `/enc` and `/enhance` non-interactively (no stuck menu):

```bash
npx skills add varshith9993/enhance -g --all --yes
```

Project-only install (current repo only):

```bash
npx skills add varshith9993/enhance --all --yes
```

---

### Direct Global Install (Antigravity, Claude Code, Cursor, Codex, OpenCode, Gemini CLI)

These commands install **both** `enhance/` and `enc/` into the exact global folder each tool reads. They overwrite any old copy cleanly.

#### Antigravity (`~/.gemini/config/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.gemini\config\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.gemini/config/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Claude Code (`~/.claude/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.claude\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.claude/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Cursor (`~/.cursor/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.cursor\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.cursor/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Codex CLI (`~/.codex/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.codex\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.codex/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### OpenCode (`~/.config/opencode/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.config\opencode\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.config/opencode/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Gemini CLI (`~/.gemini/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.gemini\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.gemini/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

> **Remember:** Close and reopen the tool after running any command above so `/enc` and `/enhance` appear in the `/` menu.

---

### Web Chats, Cloud IDEs & Free Plans

Every web platform can use `enhance` by loading [`skills/enhance/SKILL.md`](skills/enhance/SKILL.md) once:

| Platform | How to Add |
|---|---|
| **Claude.ai (Free & Paid)** | **Option A (Skill ZIP):** Enable **Settings → Capabilities → Code execution and file creation**, zip the `skills/enhance/` folder (folder at ZIP root), then go to **Customize → Skills → Add skill** and upload it. **Option B (Instant, works everywhere):** Paste `skills/enhance/SKILL.md` into **Settings → Profile → Personal preferences**. |
| **ChatGPT** | Paste `skills/enhance/SKILL.md` into **Settings → Personalization → Custom Instructions** (or a Project / Custom GPT). |
| **Gemini Web** | Paste `skills/enhance/SKILL.md` into a **Gem** (or **Saved Info**). |
| **Grok (xAI)** | Paste `skills/enhance/SKILL.md` into **Custom Instructions** / Project instructions. |
| **Meta AI / Muse** | Paste `skills/enhance/SKILL.md` at the start of a chat or saved instructions slot. |
| **Qwen Chat / Alibaba Coder** | Paste `skills/enhance/SKILL.md` into **Custom Roles** / system instructions. |
| **DeepSeek** | Standard chat (V3): paste into system/custom instructions. Reasoning model (R1): paste the instructions directly in your first user message instead of a rigid system prompt. |
| **Replit Agent** | Paste `skills/enhance/SKILL.md` into **Workspace Settings → Agent Customization → Custom Instructions** (or add it to `replit.md` in a project). |

---

### Local Models (Ollama) & Any SDK / API

**Ollama (`Modelfile`):**
Save the contents of `skills/enhance/SKILL.md` inside a `Modelfile` next to your base model:

```dockerfile
FROM qwen2.5-coder
SYSTEM """
<paste contents of skills/enhance/SKILL.md here>
"""
```

Create and run it from your terminal (same on Windows, macOS, and Linux):

```bash
ollama create my-enhancer -f ./Modelfile
ollama run my-enhancer
```

**Any SDK / API (OpenAI, Anthropic, Gemini, DeepSeek, Qwen, Grok, Meta/Llama):**
Load `skills/enhance/SKILL.md` as the `system` message (or `system_instruction`):

```json
[
  { "role": "system", "content": "<contents of skills/enhance/SKILL.md>" },
  { "role": "user", "content": "build a login page #under 80 words# /enc" }
]
```

*(For DeepSeek-R1, prepend the instructions to the user turn instead of using a rigid system prompt.)*

---

## Usage

Add `/enc` or `/enhance` anywhere in your prompt. Both appear in autocomplete and execute the exact same workflow:

```text
build a responsive pricing page with monthly and yearly toggle /enc
```

```text
compare postgres vs sqlite for a small internal dashboard /enhance
```

### The 4-Option Confirmation Gate

Instead of blindly running the rewritten prompt or printing a wall of chat text, the AI opens a confirmation prompt labeled `Enhanced for: <Model> · <Domain>` with strictly 4 options:

| Option | What Happens |
|---|---|
| **Yes, allow** | Runs the enhanced prompt immediately (or outputs a clean copy-paste prompt if the host lacks image/video/audio generation). |
| **No (use original prompt)** | Ignores the enhancement and runs your original message as sent. |
| **Retry enhancement** | Rewrites the prompt from a different angle or structure (same token cap and rules) and asks again. |
| **User's message** | Lets you send your own edited prompt instead. |

### Inline Rules with `#...#`

Put instructions meant *for the enhancer* between `#` and `#`. They guide the rewrite and are stripped out of the final prompt.

```text
build a login page.
#under 90 words, TypeScript only, no external auth libraries# /enc
```

```text
write a REST endpoint for user profiles
#use C# and keep dark mode accents at #111111# /enc
```

```text
explain how JWT refresh tokens work
#beginner friendly, answer as a short comparison table# /enc
```

Parsing rules:
- Matches from the **first `#` to the last `#`**. Any `#` characters in the middle stay literal text (so `C#` and hex colors like `#111111` work normally).
- Empty or meaningless `#...#` spans are ignored without breaking the prompt.
- If the main prompt itself is empty or has no clear intent, the AI invents nothing and asks in one short sentence what you want.

### Conversation-Aware Context & Model Detection

- **Uses your past conversation (inside the same chat):** When you run `/enc` or `/enhance` in an ongoing session, the AI already sees your earlier messages in that chat window—your stack, file paths, design tokens, and prior choices—and reuses them instead of making you repeat yourself. (It cannot read separate chats outside the current window.)
- **Figures out the active AI automatically:** The model reads its own identity from its system context (no API calls, no extra tokens). If a wrapper hides the model name, it falls back to `Universal`.

Example (same chat):
- **Turn 1:** *"Set up a Next.js App Router project with Tailwind CSS and Lucide icons."*
- **Turn 2:** *"add a dark mode toggle in the navbar /enc"*
- **Result:** Targets your Next.js App Router + Tailwind + Lucide setup and existing navbar component automatically.

---

## Real-World Before vs. After Examples

### 1. Coding & UI (Same Prompt, Tailored per Model)

Raw input:
```text
build a login page #under 80 words# /enc
```

**Claude** (XML sections + brief *why* on key constraints):
```xml
<goal>Build a responsive email/password login page.</goal>
<requirements>
- Inputs for email and password (show/hide toggle), Remember me checkbox, Submit button.
- Inline validation for required fields, email format, and min length; preserve typed values so users don't retype after an error.
- Loading state disabling repeat submits, plus invalid-credentials message.
- Links for Forgot password and Create account.
</requirements>
<constraints>Accessible labels, logical tab order, Enter-key submit.</constraints>
<output>Modular component with separate validation logic.</output>
```

**Codex / Cursor / Replit** (tight spec + pass/fail checks):
```markdown
Build a responsive login page component (email, password).
- Controls: show/hide toggle, Remember me, Submit, Forgot password & Create account links.
- Validation: inline errors for empty, invalid email, short password; keep input values.
- States: loading blocks double submit; clear invalid-credentials error.
- Accessibility: labels, tab order, Enter submits.
Checks: invalid fields block submit with inline errors; double-click cannot submit twice.
```

**Gemini** (goal-first + short grouped bullets):
```markdown
Goal: Build a responsive login page with modular validation.
- UI: email, password (show/hide toggle), Remember me, Submit, Forgot password and Create account links.
- Validation & states: inline errors (keep typed values), loading state preventing double submits, invalid-credentials message.
- Accessibility: labels, tab order, Enter-key submit.
Output: Component code plus a separate validation helper.
```

### 2. Agentic / Multi-Step

Raw input:
```text
refactor our checkout webhook handler to retry safely /enc
```

Enhanced prompt:
```markdown
Goal: Make the checkout webhook handler idempotent and safe to retry without changing public API routes.
Steps:
1. Locate the webhook handler and its tests.
2. Deduplicate events by provider event ID before processing state changes.
3. Wrap DB writes in a transaction and return 2xx for duplicate events, 5xx only on retryable failures.
4. Add tests covering duplicate delivery, partial failure rollback, and invalid signatures.
Guardrails: Do not touch billing plans or unrelated routes.
Done when: Existing and new webhook tests pass and git diff stays scoped to the webhook module.
```

### 3. Normal Q&A / Research

Raw input:
```text
compare postgres vs mongodb for an early-stage saas app /enc
```

Enhanced prompt:
```markdown
Compare PostgreSQL and MongoDB for an early-stage B2B SaaS app (small team, fast iteration, relational billing/user data expected).
Cover: data modeling, migrations, ACID transactions, scaling limits, hosting cost, and developer speed.
Include concrete "Choose Postgres when..." and "Choose MongoDB when..." criteria.
Output: One concise comparison table followed by a 3-sentence recommendation. Skip generic definitions.
```

### 4. Image Generation (Flux, Midjourney, Nano Banana, DALL-E, Ideogram)

Raw input:
```text
rainy tokyo coffee shop at night /enc
```

Enhanced prompt (pure descriptive text—no XML wrappers):
```text
Exterior view of a narrow Tokyo coffee shop in a rain-slicked alley at night, warm amber tungsten light spilling from foggy glass onto wet asphalt reflections, 35mm street photography aesthetic, slight film grain, shallow depth of field, muted teal shadows with glowing neon signage accents, candid atmospheric mood, 16:9 framing, no people blocking the doorway, no watermarks or garbled text.
```

### 5. Video Generation (Veo, Sora, Runway, Kling)

Raw input:
```text
drone shot over misty mountains at sunrise /enc
```

Enhanced prompt (motion arc + camera + lighting + audio cue):
```text
Slow forward aerial drone push gliding just above pine ridges into a misty mountain valley at sunrise. Start low in cool blue haze, reveal golden sunlight breaking over distant peaks, end with clouds parting below the camera. Smooth stabilized motion, warm-to-cool color contrast, crisp natural detail, 8-second continuous take, ambient wind audio cue.
```

### 6. Audio / Music / Voice (Suno, Udio, ElevenLabs)

Raw input:
```text
lofi beat for late night coding /enc
```

Enhanced prompt:
```text
Instrumental lofi hip-hop track for late-night coding, 78 BPM, calm focused mood. Warm Rhodes electric piano chords, dusty vinyl crackle, soft swung boom-bap drums, muted round bassline. Gentle intro, steady hypnotic loop with subtle filter movement, clean fade-out, warm analog tape mix, no vocals, no abrupt drops.
```

---

## Token Optimization

Prompt enhancers fail when rewriting the prompt costs more tokens than just running the task. `enhance` is built to stay small:

| Optimization | How It Saves Tokens |
|---|---|
| **Zero extra file reads** | Model styles and domain playbooks are inlined in `skills/enhance/SKILL.md`. Firing `/enc` or `/enhance` never triggers extra tool calls that re-send your whole chat history. |
| **Zero clarifying-question loops** | Infers sensible defaults or uses chat context directly instead of burning extra back-and-forth turns before showing the prompt. |
| **Proportional word caps** | Keeps rewrites tight: **35–80 words** (Q&A / quick edit / media), **80–150 words** (coding / UI / agentic), **150–220 words max** (full apps). |
| **Filler stripping** | Removes polite fluff ("please", "act as an expert") and empty adjectives ("modern", "robust", "seamless"). |
| **Conversation reuse** | References existing stack, paths, and decisions instead of repeating them. |
| **Fewer fix-it turns** | Spending ~60–140 tokens once up front avoids multi-thousand-token correction loops caused by vague prompts. |

---

## How `enhance` Compares

| Feature | `varshith9993/enhance` | `nidhinjs/prompt-master` | `github/awesome-copilot` | `krunalkanojiya22/prompt-enhancer` | `stitch-skills` / `open-design` |
|---|---|---|---|---|---|
| **Primary focus** | Multi-domain, low-token, in-place enhancer | Multi-tool prompt generator (30+ platforms) | General Copilot chat prompt optimizer | Messy / spoken rough ideas | UI/UX & frontend design prompts |
| **Domains covered** | Q&A, Coding, Agentic, Image, Video, Audio | Coding, Chat, Image/Video | General chat / `.prompt.md` | General text & coding | UI / Frontend only |
| **Model-specific formatting** | Auto-detects active model (no extra reads) | Routes across platform templates | Mostly model-agnostic | General structured draft | Design-system / Stitch focused |
| **Conversation-aware** | Reuses active chat context | Limited (often asks upfront) | Builds from editor context | Draft-focused | Uses `DESIGN.md` context |
| **Clarifying questions** | **No** (zero extra turns) | Yes (up to 3 questions) | No | Minimal | No |
| **Inline `#...#` rules** | **Yes** (literal middle `#`) | No | No | No | No |
| **4-option in-place gate** | **Yes** (Allow / Original / Retry / Edit) | No (outputs draft) | No (single copy block) | No (outputs draft) | No (outputs spec) |
| **Both `/enc` & `/enhance` autocomplete** | **Yes** (`skills/enc` + `skills/enhance`) | No | No | No | No |

---

## Supported Models & Domains

- **Models (auto-detected for text, coding, and agentic tasks):** Claude, Codex / GPT, Cursor, OpenCode, Replit Agent, Gemini, Grok (xAI), DeepSeek, Qwen / Alibaba Coder, Meta / Llama / Muse, and Universal fallback.
- **Media domains (pure descriptive prompts, no XML wrappers):** Image (Flux, Midjourney, Nano Banana, DALL-E, Ideogram), Video (Veo, Sora, Runway, Kling), and Audio (Suno, Udio, ElevenLabs).
- Full human-readable notes live in [profiles/model-profiles.md](profiles/model-profiles.md).

---

## Proof: Research, Official Docs & Videos

### Peer-Reviewed & arXiv Research
- **Sclar et al. (ICLR 2024)** — [*Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design*](https://arxiv.org/abs/2310.11324): Meaning-preserving prompt formatting changes alone (spacing, separators, layout) swung accuracy by up to **76 points** on LLaMA-2-13B. Different models correlated poorly on which format worked best.
- **He et al. (2024)** — [*Does Prompt Formatting Have Any Impact on LLM Performance?*](https://arxiv.org/abs/2411.10541): Identical task content formatted as plain text, Markdown, JSON, and YAML produced up to **40% variance** on GPT-3.5-turbo, with no single format winning across every model and task.

### Official Model-Lab Prompting Guides
- [Anthropic — Use XML tags for Claude](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags)
- [OpenAI — Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [Google — Gemini Prompt Design Strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)

### Official Video Channels & Talks
- [Anthropic (@anthropic-ai)](https://www.youtube.com/@anthropic-ai) — search *"Prompting 101 | Code w/ Claude"* for Anthropic Applied AI's live before/after prompting workshop.
- [OpenAI (@OpenAI)](https://www.youtube.com/@OpenAI) — developer workshops covering task definition, constraints, and evaluation.
- [Google for Developers (@GoogleDevelopers)](https://www.youtube.com/@GoogleDevelopers) — Gemini prompt design sessions.

---

## Live Proof

Track real side-by-side tests (raw prompt vs. `/enc` or `/enhance`) here. See [assets/README.md](assets/README.md) for screenshot filenames.

| Task | Model | Raw Prompt Result | With `/enc` Result | Turns Saved |
|---|---|---|---|---|
| Coding: responsive login page | _add model_ | _fill after test_ | _fill after test_ | _e.g. 3 → 1_ |
| Image: rainy Tokyo coffee shop | _add model_ | _fill after test_ | _fill after test_ | _e.g. 4 → 1_ |
| Q&A: Postgres vs MongoDB | _add model_ | _fill after test_ | _fill after test_ | _e.g. 2 → 1_ |

<!--
Uncomment once you add screenshots to assets/ (see assets/README.md):

| Coding (Without `/enc`) | Coding (With `/enc`) |
|---|---|
| ![Coding Before](assets/coding-before.png) | ![Coding After](assets/coding-after.png) |

| Image (Without `/enc`) | Image (With `/enc`) |
|---|---|
| ![Image Before](assets/image-before.png) | ![Image After](assets/image-after.png) |
-->

---

## Repository Layout

```text
enhance/
├── skills/
│   ├── enhance/
│   │   └── SKILL.md            # Main /enhance runtime instructions (self-contained)
│   └── enc/
│       └── SKILL.md            # Tiny /enc alias pointing to enhance/SKILL.md
├── profiles/
│   └── model-profiles.md       # Extended model & domain reference (docs only)
├── assets/
│   └── README.md               # Guide for adding live proof screenshots
├── README.md
├── .gitignore
└── LICENSE
```

## Contributing & License

Pull requests that tighten token count, improve a domain playbook, or add a verified model tweak are welcome. Keep `skills/enhance/SKILL.md` compact so runtime overhead stays low.

Released under the [MIT License](LICENSE).
