---
name: enc
description: Short alias for /enhance. Upgrades rough prompts across Q&A, coding, agentic, image, video, and audio tasks with minimal tokens, chat context, #...# rules, model-specific formatting, and 4-option confirmation.
---

# `/enc` Alias for `/enhance`

Exact alias for `/enhance`. Follow `../enhance/SKILL.md` word-for-word with zero extra chatter.

If `../enhance/SKILL.md` is not present alongside this folder, apply the same rules directly:
1. Strip `/enc`. Parse `#...#` from the **first `#` to the last `#`** (middle `#` stays literal) as enhancer rules; ignore empty/meaningless spans. If the remaining prompt is empty/unclear, ask one short clarifying sentence.
2. Detect domain (Q&A, Coding/UI, Agentic, Image, Video, Audio) and reuse current chat context. Keep tight word caps: 35–80 (Q&A/media), 80–150 (coding/UI/agentic), 150–220 max (full app). Strip filler.
3. Auto-detect model style for text/coding/agentic only (XML for Claude; tight spec + checks for Codex/GPT/Cursor/OpenCode/Replit; direct goal-first for Gemini/Grok/DeepSeek/Qwen/Meta/Universal). Use pure descriptive text (no XML) for Image/Video/Audio.
4. Confirm before executing using the host's native question tool with header `Use this enhanced prompt? (Enhanced for: <Model> · <Domain>)` and strictly 4 options: `Yes, allow`, `No (use original prompt)`, `Retry enhancement`, and `User's message` (pass only 1–3 if host adds `Other`).
