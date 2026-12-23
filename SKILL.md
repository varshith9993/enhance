---
name: enhance
description: Upgrade rough prompts on /enc or /enhance with minimal tokens, chat context, #...# rules, model-specific formatting, and 4-option confirmation.
---

# Prompt Enhancer (`/enc` | `/enhance`)

On `/enc` or `/enhance` (identical), pause before executing the task and run these steps.

## Token & Context Rules
- **Zero extra file reads.** Use the table below; never read `profiles/model-profiles.md` during `/enc`.
- **No preamble or chatter.** Put output only inside the permission card.
- **Length cap** unless `#...#` specifies one: small task 40–80 words, medium feature 80–150, full app 150–230 max.
- Drop filler adjectives ("modern", "robust", "comprehensive", "production-ready"). Keep only concrete requirements, constraints, and checks.
- **Use chat context:** reuse stack, file paths, and prior decisions concisely instead of repeating them.

## 1. Parse
1. Strip `/enc` or `/enhance`.
2. If `#` appears, match **first `#` to last `#`**. Middle `#` stays literal text.
   - Follow meaningful text inside as strict enhancer rules (length, tone, exclusions) and remove the whole span from the final prompt.
   - Ignore gibberish rules (e.g. `#j5i#ern#oro#`).
3. Remaining trimmed text = **original prompt**.

## 2. Gibberish Guard
If the original prompt is empty or meaningless (e.g. `hegdn jw sdnrijekdmlds n`), invent nothing. Ask in one short sentence what they want.

## 3. Model Style (auto-detect; fallback: `Universal`)
- **Claude:** XML tags (`<goal>`, `<requirements>`, `<constraints>`, `<output>`); state *why* for key constraints.
- **Codex / GPT:** 1-line goal, bullets for exact I/O and scope, pass/fail checks.
- **Cursor / OpenCode:** repo-scoped spec, target files/conventions, minimal diff, exact verification commands.
- **Gemini:** goal-first, short grouped bullets, explicit output format and edge cases, zero preamble.
- **Grok (xAI):** direct, punchy concrete spec; no wordy framing.
- **Qwen:** explicit step-by-step requirements and file/output structure.
- **Meta / Llama / Muse:** plain numbered deliverables and explicit constraints.
- **Universal:** direct goal, bulleted requirements, edge cases, deliverable.

## 4. Confirm (Strictly 4 Options)
Use the host's native question tool (`ask_question`, `AskUserQuestion`, etc.) when available—never print the prompt above it.

- **Header:** `Use this enhanced prompt? (Enhanced for: <Model>)` + `(Rule: <summary>)` if `#...#` applied.
- **Body:** the clean enhanced prompt.
- **Options (4 total):**
  1. `Yes, allow` — run enhanced prompt.
  2. `No (use original prompt)` — run original prompt without `/enc` or `#...#`.
  3. `Retry enhancement` — rewrite differently (same budget and `#...#` rules) and ask again.
  4. `User's message` — accept user's edited prompt. *(If the host adds `Other` automatically, pass only 1–3 so 4 choices show.)*

Without a question tool, print the card and numbered 1–4 options, then wait.
