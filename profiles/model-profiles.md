# Model Prompt Profiles & Domain Playbooks

> **Note:** `skills/enhance/SKILL.md` embeds the compact runtime lookup directly so `/enc` and `/enhance` run with **zero extra file reads** and minimal token cost. (`skills/enc/SKILL.md` is the tiny alias pointing to it so both slash commands appear in autocomplete menus.) Use this file as the extended reference when tuning or adding profiles.

## Text, Coding & Agentic Archetypes

### 1. Structured-Section Style
- **Best for:** Claude (Anthropic)
- **Format:**
  - Group instructions under clean XML tags (`<goal>`, `<requirements>`, `<constraints>`, `<output>`).
  - Briefly state *why* key constraints matter when it improves judgment.
  - Keep rules explicit and unambiguous; avoid vague adjectives.

### 2. Spec-Driven Agent Style
- **Best for:** Codex / GPT (OpenAI), Cursor, OpenCode, Replit
- **Format:**
  - Lead with a single sharp task statement.
  - Use tight Markdown bullets for exact behavior, files/modules, inputs/outputs, and edge cases.
  - End with concrete pass/fail checks or verification commands.

### 3. Direct Goal-First Style
- **Best for:** Gemini (Google), Grok (xAI), DeepSeek, Qwen / Alibaba Coder, Meta / Llama / Muse
- **Format:**
  - Start immediately with the concrete goal and stack/domain.
  - List requirements in short, scannable bullets grouped by area.
  - Specify the exact deliverable format and key edge cases.
  - Keep nesting shallow for reasoning and open-weight/local models.

## Model Tuning Table

| Model / Agent | Base Archetype | Extra Tuning Hint |
|---|---|---|
| **Claude** | Structured-Section | Use concise XML tags and state the reason behind non-obvious constraints. |
| **Codex / GPT** | Spec-Driven Agent | Include clear acceptance criteria and keep changes strictly scoped. |
| **Cursor** | Spec-Driven Agent | Match existing repo conventions, clean edits, and minimal diff. |
| **OpenCode** | Spec-Driven Agent | Specify exact commands to run and expected pass/fail checks. |
| **Replit Agent** | Spec-Driven Agent | Scope edits cleanly to the app files and state clear run/preview checks. |
| **Gemini** | Direct Goal-First | Front-load goal, core features, and output structure; keep wording crisp. |
| **Grok (xAI)** | Direct Goal-First | Stay punchy and practical; concrete specs, no wordy framing. |
| **DeepSeek** | Direct Goal-First | Keep instructions direct; avoid rigid roleplay or heavy nesting (especially R1). |
| **Qwen / Alibaba Coder** | Direct Goal-First | Spell out step-by-step requirements and expected file/code structure. |
| **Meta / Llama / Muse** | Direct Goal-First | Use plain numbered deliverables and explicit constraints; avoid deep nesting. |
| **Universal** | Direct Goal-First | Clear goal, bulleted requirements, edge cases, and expected deliverable. |

## Task Domain Playbooks

| Domain | What to Include | Wrapper? |
|---|---|---|
| **Normal Q&A / Research** | Exact question, audience/depth, constraints, output format (table, steps, brief answer). | Use model style |
| **Coding / UI** | Stack/scope, behavior, layout/design cues if UI, edge/error states, pass/fail checks. | Use model style |
| **Agentic / Multi-step** | Concrete goal, workspace/tool scope, ordered milestones, guardrails (what not to touch), done criteria. | Use model style |
| **Image Gen** (Flux, Midjourney, Nano Banana, DALL-E, Ideogram) | Subject + action, composition/lens, lighting/mood, style/medium, palette/aspect ratio, exclusions. | Pure descriptive prompt (no XML) |
| **Video Gen** (Veo, Sora, Runway, Kling) | Subject + motion arc (start → action → end), camera movement, lighting/atmosphere, pacing/duration, style/audio cue. | Pure descriptive prompt (no XML) |
| **Audio / Music / Voice** (Suno, Udio, ElevenLabs) | Genre/mood/BPM, instruments or vocal tone, structure/pacing, mix texture, duration/lyrics cue. | Pure descriptive prompt (no XML) |

## Token-Wasting Patterns to Strip

- **Filler openers:** "Please", "Could you kindly", "Act as a world-class expert", "I would like you to".
- **Empty adjectives:** "modern", "robust", "comprehensive", "production-ready", "seamless", "high-quality".
- **Redundant context:** re-explaining the stack, repo structure, or decisions already stated earlier in the chat.
- **Unnecessary nesting:** deeply indented outlines or verbose XML on short queries, reasoning models (DeepSeek-R1), and local/small models.
- **Premature clarifying loops:** asking multiple back-and-forth questions when sensible defaults already exist.

## Adding a New Model

Add one row to the Model Tuning Table pointing to one of the three base archetypes plus a single tuning hint. If it should run at zero extra token cost during `/enc` or `/enhance`, add one short line to section 3 of `skills/enhance/SKILL.md`.
