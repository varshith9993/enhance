# Model Prompt Profiles

> **Note:** `SKILL.md` embeds a compact runtime lookup table so `/enc` and `/enhance` run with **zero extra file reads** and minimal token cost. Use this file as the extended reference when adding or tuning model profiles.

Group models into three base archetypes, with small model-specific tweaks on top. Any unrecognized model uses **Universal**.

## Base Archetypes

### 1. Structured-Section Style
- **Best for:** Claude (Anthropic)
- **How to format:**
  - Group instructions under clean labeled sections (`<goal>`, `<requirements>`, `<constraints>`, `<output>`).
  - Briefly state *why* important constraints matter when it improves judgment.
  - Keep rules explicit and unambiguous; avoid vague adjectives.

### 2. Spec-Driven Agent Style
- **Best for:** Codex / GPT (OpenAI), Cursor, OpenCode
- **How to format:**
  - Lead with a single sharp task statement.
  - Use tight Markdown bullet lists for exact behavior, files/modules, inputs/outputs, and edge cases.
  - End with concrete verification steps (what must work or pass when done).
  - Cut all conversational fluff.

### 3. Direct Goal-First Style
- **Best for:** Gemini (Google), Grok (xAI), Qwen (Alibaba), Meta / Llama / Muse
- **How to format:**
  - Start immediately with the concrete goal and stack/domain.
  - List requirements in short, scannable bullets grouped by area (UI, API, data, validation).
  - Specify the exact deliverable format and key edge cases.
  - Keep language direct and plain—no roleplay preambles.

---

## Specific Model Tweaks

| Model / Agent | Base Archetype | Extra Tuning Hint |
|---|---|---|
| **Claude** | Structured-Section | Use concise XML-style tags and explain the reason behind non-obvious constraints. |
| **Codex / GPT** | Spec-Driven Agent | Include clear acceptance criteria and keep changes scoped strictly to the task. |
| **Cursor** | Spec-Driven Agent | Emphasize matching existing repo conventions, clean edits, and minimal diff. |
| **OpenCode** | Spec-Driven Agent | Be explicit about commands to run and expected pass/fail verification checks. |
| **Gemini** | Direct Goal-First | Front-load the goal, core features, and output structure; keep wording crisp. |
| **Grok (xAI)** | Direct Goal-First | Keep it punchy and practical; focus on concrete specs and avoid wordy framing. |
| **Qwen** | Direct Goal-First | Spell out step-by-step requirements and expected file/code structure explicitly. |
| **Meta / Llama / Muse** | Direct Goal-First | Use simple, explicit instructions with numbered deliverables and clear constraints. |
| **Universal** | Direct Goal-First | Clear goal, bulleted requirements, edge cases, and expected deliverables. |

## Adding a New Model

Add one row to the table above pointing to one of the three base archetypes plus a single tuning hint. No code changes required.
