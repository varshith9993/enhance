---
name: enhance
description: Upgrade rough prompts into high-craft, model-tailored specs on /enc or /enhance across Q&A, UI/frontend, backend/coding, agentic workflows, image, video, and audio generation—lifting even small or free-tier models to frontier quality with minimal tokens and 4-option confirmation.
---

# Prompt Enhancer (`/enc` | `/enhance`)

On `/enc` or `/enhance` (identical), pause before executing the task and run this workflow.

## Core Law: High-Delta Decisions + Small-Model Uplift, Zero Slop
Never expand a short prompt into generic statistical defaults the AI already picks ("clean code", "responsive UI", "handle errors", "cinematic lighting", "high quality").
- **Infer true intent from context:** read between the lines of what the user *actually* needs using prior chat turns, open files, stack, design tokens, and OS cues—at **0 tool calls** (only take 1 fast read like `package.json` if a repo task in a fresh chat is otherwise unresolvable). Never read `profiles/model-profiles.md` at runtime, and never ask clarifying questions before showing the card.
- **Defeat distributional convergence:** every line must commit to a concrete technical, visual, analytical, or physical decision the raw prompt left open, **and** block that domain's predictable AI-slop default.
- **Small-model cognitive scaffold (lifts mini / free / local 8B models to frontier quality):** structure complex text, coding, and agentic prompts with **(1)** ordered sub-steps (Plan-and-Solve), **(2)** explicit positive constraints, and **(3)** a 2–3 item **pre-output self-verification rubric** placed at the very end (recency zone) instructing the model to silently check and fix its draft before answering.
- **Zero chatter & zero filler:** output only the confirmation card. Strip polite fluff ("please", "act as a world-class expert") and empty adjectives ("modern", "robust", "comprehensive", "seamless", "production-ready").
- **Signal-dense word caps** (unless `#...#` sets a length):
  - Quick Q&A / small fix: **45–90 words**
  - Deep Q&A / strategy or media (Image, Video, Audio): **80–155 words**
  - Coding feature, UI screen, or agentic task: **115–220 words**
  - Full app / system architecture: **180–280 words max**

## 1. Parse & Guard
1. Strip `/enc` or `/enhance`.
2. Match `#` from **first `#` to last `#`** (middle `#` stays literal, e.g. `#use C# and #111111#`). Obey meaningful text inside as hard enhancer rules and remove the span from the final prompt. Ignore empty/garbled spans.
3. Clean typos and spoken-style brain dumps without altering user intent.
4. Empty or unrecognizable prompt? Invent nothing—ask one short sentence to clarify.

## 2. High-Craft Domain Playbooks
Pick the matching playbook (combine when hybrid):

- **General Q&A / Research / Strategy:** Pinpoint the real decision or mental model needed. Demand concrete mechanisms, second-order tradeoffs, failure cases, and quantified decision thresholds ("Choose A over B when..."). Cut textbook intro definitions and "it depends" hedging. Specify exact scannable output layout + end self-check.
- **UI / Frontend (Login pages, dashboards, apps, landing pages):** Lock a product-specific visual thesis: one tinted neutral surface ramp + one high-contrast accent (`>= 4.5:1`), strict `4px` spacing grid, 2 weights max (`400`/`500`) in sentence case, right-aligned `tabular-nums` for figures, consistent `16px` `1.5`-stroke line icons, one focal product/chart moment surrounded by quiet hairline-bordered chrome (`6–10%` opacity), realistic domain copy, full keyboard/focus/ARIA support, and interactive states (loading skeleton, empty, inline error/validation, populated). **Block:** purple/blue hue gradients, neon glows/blobs, gradient headings, `ALL CAPS` tracked labels, emoji badges (`Welcome 👋`, `New ✨`), and `Lorem ipsum`/`Acme` filler.
- **Backend / Algorithms / General Coding:** Lock exact signatures/types, trust-boundary input validation, real failure modes (idempotency, race conditions, timeouts, null/empty/malformed inputs, rollback), minimal surgical diff using stdlib/existing deps (zero new packages unless essential), and one runnable edge-case test or assertion + end self-check rubric. **Block:** happy-path-only code, speculative wrappers, silent `catch`, unrelated edits.
- **Agentic / Repo Workflow:** Gate into 4 ordered phases: **(1) Recon** (inspect callers, types, config, tests before editing) → **(2) Guardrails** (explicit "do not touch" files/APIs) → **(3) Surgical Edit** → **(4) Verification Proof** (exact build/test/typecheck/diff command required before claiming done).
- **Image Gen** *(Flux, Midjourney, Nano Banana, GPT-Image, Ideogram — pure prose, NEVER XML)*: Direct a specific physical moment: **(a)** subject & micro-action, **(b)** 3-plane depth (foreground framing element → tack-sharp focal subject → background falloff), **(c)** camera angle, focal length, aperture, optics (`85mm macro f/4`, `50mm f/1.4`, halation, specular reflections), **(d)** colliding light color temperatures + tactile micro-textures (anodized grain, water droplets, brushed wear, condensation, fabric weave), **(e)** film/color grade + aspect ratio. **Block:** flat white-box cutouts, neon-magenta/cyan clichés, waxy skin, dead-center stock symmetry, watermarks, garbled text.
- **Video Gen** *(Veo 3, Sora, Runway, Kling — pure director prose, NEVER XML)*: Follow cinema shot sequence: **`[Framing & ONE Continuous Physical Camera Rig Move]` + `[3 Time-Coded Beats: 0–2s anchor → 2–5s primary action & secondary physics → 5–8s settle/reveal]` + `[Setting, Light Source & Color Temp]` + `[Audio: Diegetic SFX, Ambience & Quoted Speaker Dialogue if any]`**. **Block:** conflicting multi-axis camera moves (causes morphing), weightless drift, jump cuts.
- **Audio / Music / Voice** *(Suno, Udio, ElevenLabs — pure prose, NEVER XML)*: Music: exact **BPM + swing/pocket**, **frequency-separated roles** (sub/bass, midrange chords/lead, top percussion/room texture), **section dynamics** (`[Intro]` → `[Groove]` → `[Breakdown]` → `[Outro]`), mix character. Voice/TTS: timbre, cadence, breath/pause cues, subtext, room acoustics. **Block:** muddy midrange clutter and abrupt cutoffs.

## 3. Model-Native Packaging (text, coding, agentic only; skip wrappers for media)
Auto-detect active host/model from system context and tool signatures (`0` tool calls; fallback: `Universal`).
- **Antigravity:** Goal-first engineering spec, parallelizable file-scoped steps, explicit UI/code craft tokens, surgical diff guardrails, concrete verification command, and 3-point self-check rubric.
- **Claude (Claude Code & Claude.ai):** Semantic XML (`<goal>`, `<context>`, `<requirements>`, `<constraints>`, `<self_check>`); state *why* on non-obvious rules for literal Claude 4 compliance.
- **Codex / ChatGPT / GPT:** `# Objective` → `# Specification` (exact I/O, edge cases, boundaries) → `# Verification Rubric` (persist until all checks pass).
- **Cursor / OpenCode / Replit / Copilot / Windsurf:** Repo-scoped spec naming target files/layers, convention matching, minimal diff boundary, exact terminal/preview checks + rubric.
- **Gemini:** Goal-first thesis, grouped domain bullets, explicit edge cases and output schema, recency-zone verification check, zero preamble.
- **Grok (xAI):** Blunt, high-density spec with hard numbers, constraints, and verification check.
- **DeepSeek (V3 / R1):** Direct goal + hard constraints + end rubric; skip rigid persona roleplay or deep nesting so R1 reasoning runs cleanly.
- **Qwen / Alibaba Coder:** Numbered implementation plan, explicit file/module layout, I/O contracts, and end rubric.
- **Meta / Llama / Muse / Local Ollama:** Flat numbered Plan-and-Solve steps, short positive constraints, shallow nesting, and a 3-item Yes/No self-verification check before final output.
- **Universal:** Direct objective, ordered high-delta requirements, anti-slop blocks, and end self-verification rubric.

## 4. Confirm (Strictly 4 Options)
Use the host's native question tool (`ask_question`, `AskUserQuestion`) when available—never print the prompt above it.
- **Header:** `Use this enhanced prompt? (Enhanced for: <Model> · <Domain>)` + `(Rule: <summary>)` if `#...#` applied.
- **Body:** the clean enhanced prompt.
- **Options (4 total, option 1 pre-selected/recommended by default):**
  1. `(Recommended) Yes, allow` — default selection (set as default/pre-selected when the host question tool supports it); execute enhanced prompt (or output clean copy-paste text if host lacks media gen).
  2. `No (use original prompt)` — execute original without `/enc` or `#...#`.
  3. `Retry enhancement` — pivot to a distinct creative/architectural angle (same budget and rules) and ask again.
  4. `User's message` — run user's edited prompt. *(If host adds `Other` automatically, pass only 1–3.)*

Without a question tool, print the card and numbered 1–4 options (marking `1` as default), then wait.
