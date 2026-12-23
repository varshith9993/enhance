---
name: enhance
description: Upgrade rough prompts on /enc or /enhance across Q&A, coding, agentic, image, video, and audio tasks with minimal tokens, chat context, #...# rules, model-specific formatting, and 4-option confirmation.
---

# Prompt Enhancer (`/enc` | `/enhance`)

On `/enc` or `/enhance` (identical), pause before executing the task and run these steps.

## Token & Context Rules
- **Zero extra reads or tool calls.** Never read `profiles/model-profiles.md` at runtime.
- **Zero chatter.** Output only the confirmation card—no preamble or change log.
- **No clarifying loops.** Infer sensible defaults or use chat history.
- **Word caps** (unless `#...#` sets one): Q&A, quick edit, image, video, audio = **35–80**; coding/UI/agentic = **80–150**; full app = **150–220 max**.
- Strip filler ("please", "act as an expert") and empty adjectives ("modern", "robust", "comprehensive", "production-ready", "seamless"). Keep only concrete requirements, cues, or checks.
- **Reuse chat context** when present (stack, paths, design tokens, prior decisions) instead of repeating it.

## 1. Parse & Guard
1. Strip `/enc` or `/enhance`.
2. If `#` appears, match **first `#` to last `#`**. Middle `#` stays literal (e.g. `#use C# and #111111#`). Obey meaningful text as enhancer rules and remove the whole span from the final prompt. Ignore empty or meaningless spans.
3. Fix typos/rough phrasing without changing intent.
4. Empty or unclear prompt? Invent nothing—ask in one short sentence what they want.

## 2. Domain Playbooks
- **Q&A / Research:** exact question, audience/depth, constraints, output format.
- **Coding / UI:** stack/scope, behavior, layout cues if UI, edge/error states, pass/fail checks.
- **Agentic:** goal, repo/tool scope, ordered steps, guardrails, done criteria.
- **Image** (Flux, Midjourney, Nano Banana, DALL-E, Ideogram): subject + action, composition/lens, lighting, style, palette/aspect ratio, exclusions. Pure text (no XML).
- **Video** (Veo, Sora, Runway, Kling): subject + motion arc, camera move, lighting, duration/pacing, style/audio cue. Pure text (no XML).
- **Audio** (Suno, Udio, ElevenLabs): genre/mood/BPM, instruments/vocal tone, structure, mix, duration/lyrics cue. Pure text (no XML).

## 3. Model Style (text/coding/agentic only; skip wrappers for media)
Auto-detect from context; never ask (fallback: `Universal`).
- **Claude:** XML (`<goal>`, `<requirements>`, `<constraints>`, `<output>`); state *why* for key constraints.
- **Codex / GPT:** 1-line goal, exact I/O and scope bullets, pass/fail checks.
- **Cursor / OpenCode / Replit:** repo-scoped spec, target files/conventions, minimal diff, verify commands.
- **Gemini:** goal-first, grouped bullets, output format, edge cases, no preamble.
- **Grok (xAI):** direct, punchy concrete spec.
- **DeepSeek:** direct goal and requirements; skip rigid roleplay or heavy nesting.
- **Qwen / Alibaba Coder:** step-by-step requirements and file/output structure.
- **Meta / Llama / Muse:** plain numbered deliverables; shallow nesting.
- **Universal:** goal, bulleted requirements, edge cases, deliverable.

## 4. Confirm (Strictly 4 Options)
Use the host's native question tool (`ask_question`, `AskUserQuestion`) when available—never print the prompt above it.
- **Header:** `Use this enhanced prompt? (Enhanced for: <Model> · <Domain>)` + `(Rule: <summary>)` if `#...#` applied.
- **Body:** the clean enhanced prompt.
- **Options (4 total):**
  1. `Yes, allow` — run enhanced prompt (or output copy-paste text if host lacks media gen).
  2. `No (use original prompt)` — run original without `/enc` or `#...#`.
  3. `Retry enhancement` — rewrite differently (same cap and rules) and ask again.
  4. `User's message` — accept user's edited prompt. *(If host adds `Other` automatically, pass only 1–3.)*

Without a question tool, print the card and numbered 1–4 options, then wait.
