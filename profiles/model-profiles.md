# Model Prompt Profiles & High-Craft Domain Playbooks

> **Note:** Both `skills/enhance/SKILL.md` and `skills/enc/SKILL.md` embed the complete self-contained runtime engine directly so `/enc` and `/enhance` run in **1 single pass with zero extra file reads** and minimal token cost. They also perform **Two-Axis AI Detection** (combining the active IDE/agent harness—such as Antigravity, Qoder, Cursor, or Claude Code—with the underlying model family's native prompt structure, such as Claude XML, GPT `# Specification`, Gemini Goal-First, or Llama flat Plan-and-Solve). Use this file as the extended engineering reference when tuning or adding profiles.

## 1. Why Generic Prompt Enhancers Fail (Mode Collapse & Small-Model Drift)

1. **Distributional Convergence:** Expanding a 5-word prompt into 150 words of generic statistical defaults (*"modern responsive UI"*, *"clean robust error handling"*, *"cinematic lighting"*) gives the target AI zero new signal—because the model already defaults to its statistical average.
2. **Small / Lower-Tier Model Drift:** Smaller, faster, or free-tier models (`mini`, `flash-lite`, `Haiku`, local `8B–14B` Ollama models) stream tokens immediately without silently planning or verifying edge cases.

`enhance` solves both with minimal tokens:
- **High-Delta Decisions + Anti-Slop Blocks:** Every sentence locks a concrete non-default craft decision and explicitly blocks that domain's #1 AI-slop default.
- **Cognitive Scaffold for Any Model Tier:** Complex text, coding, and agentic prompts combine **Plan-and-Solve ordered steps**, **positive constraints**, and a **2–3 item pre-output self-verification rubric** placed at the very end (recency zone) so even lower-tier models check and self-correct their draft before answering.

---

## 2. Host & Model Packaging Table

Inside chat and IDE sessions, the AI detects its own identity and tool signatures directly from system context at **0 tool calls / 0 extra tokens**.

| Host / Model | Packaging Archetype | Specific Tuning Rules |
|---|---|---|
| **Antigravity** | Spec-Driven Agent | Goal-first engineering spec, parallelizable file-scoped steps, explicit UI/code craft tokens, surgical diff guardrails, concrete verification command, and 3-point end rubric. |
| **Claude** *(Claude Code & Claude.ai Free/Pro)* | Structured XML | Semantic XML tags (`<goal>`, `<context>`, `<requirements>`, `<constraints>`, `<self_check>`) + brief *why* on non-obvious rules for literal Claude 4 compliance. |
| **Codex / ChatGPT / GPT** | Spec-Driven | `# Objective` → `# Specification` (exact I/O, edge cases, boundaries) → `# Verification Rubric` (persist until all checks pass). |
| **Cursor / Copilot / Windsurf** | Repo-Scoped Spec | Name target files/layers, match repo conventions, keep diff minimal, end with verification check. |
| **Muse Code** | Repo-Scoped Spec | Target files/layers, convention match, minimal diff, build/test command + end rubric. |
| **OpenCode / Big Pickle** | Repo-Scoped Spec | Specify exact terminal/test commands and required pass/fail output. |
| **Replit Agent** | Repo-Scoped Spec | Scope edits cleanly to app modules and state live preview/run checks. |
| **Gemini** *(App / CLI / API)* | Direct Goal-First | Front-load objective, grouped domain bullets, explicit edge cases and output schema, recency-zone rubric, zero preamble. |
| **Perplexity** | Goal-First & Search | Source-grounded thesis, explicit evidence/citation requirements, tight comparison structure, zero preamble. |
| **Grok (xAI)** | Direct Goal-First | Blunt, high-density concrete spec with hard numbers, constraints, and pass/fail checks. |
| **Qoder** | Repo-Scoped Spec | Target files/layers, explicit change boundaries, minimal diff, and concrete verification commands. |
| **Qwen / Alibaba Coder** | Direct Goal-First | Numbered implementation plan, explicit file/module layout, I/O contracts, and end rubric. |
| **Kimi** | Direct Goal-First | Goal-first thesis, dense grouped specs/numbers, explicit output schema, recency self-check. |
| **Meta / Llama / Muse / NVIDIA Nemotron / Mistral / Ollama** | Plan-and-Solve Flat | Flat numbered Plan-and-Solve steps, short positive rules, zero deep nesting, and a 3-item Yes/No self-verification check. |
| **Universal** *(Fallback)* | Direct Goal-First | Clear objective, ordered high-delta requirements, anti-slop blocks, and end self-verification rubric. |

---

## 3. High-Craft Domain Playbooks

| Domain | High-Delta Craft Decisions to Inject | AI-Slop Failure Modes to Block | Wrapper |
|---|---|---|---|
| **General Q&A / Strategy** | Conversation-grounded lens, clean/precise/detailed explanations, concrete mechanisms, second-order failure modes, quantified thresholds (*"Choose A over B when..."*), scannable layout + self-check. | Textbook Wikipedia intro definitions, vague *"it depends"* hedging without decision rules, filler transitions. | Active model style |
| **UI / Frontend** *(Login pages, dashboards, apps)* | Tinted neutral surface ramp + 1 high-contrast accent (`>= 4.5:1`), strict `4px` spacing grid, 2 weights max (`400`/`500`) in sentence case, `tabular-nums` figures, `16px` `1.5`-stroke line icons, 1 focal product/chart moment + quiet hairline chrome (`6–10%`), plausible copy, keyboard/ARIA states, all 4 states (loading skeleton, empty, inline error/validation, populated). | Purple/blue hue gradients, neon glows/blobs, gradient headings, `ALL CAPS` tracked labels, emoji badges (`Welcome 👋`, `New ✨`), `Lorem ipsum` / `Acme` filler. | Active model style |
| **Backend / Algorithms / Coding** | Optimal time/space complexity (avoid needless O(n²), N+1 queries, redundant loops), exact signatures/types, trust-boundary input validation, concurrency/idempotency/timeout/null/rollback edge cases, minimal diff using stdlib/existing deps, runnable edge-case test or assertion + rubric. | Happy-path-only tutorial code, naive brute-force defaults, speculative wrappers/abstractions, silent `catch` blocks, unnecessary packages. | Active model style |
| **Agentic / Repo Workflow** | 4 gated phases: **(1) Recon** (read callers/types/tests) → **(2) Guardrails** ("do not touch") → **(3) Surgical Edit** → **(4) Verification Proof** command. | Editing before reading callers, scope creep across unrelated files, unverified completion claims. | Active model style |
| **Image Generation** *(Flux, Midjourney, Nano Banana, GPT-Image, Ideogram)* | Striking, editorial-grade impact: subject & micro-action, 3-plane depth (foreground → tack-sharp subject → background), camera angle + lens/aperture/optics (`85mm macro f/4`, halation, reflections), colliding light temperatures + tactile micro-textures (anodized grain, water droplets, brushed wear), film/color grade, aspect ratio. | Flat white-box cutouts, neon-magenta/cyan clichés, waxy skin, flat/basic stock symmetry, watermarks, garbled text. | Pure descriptive prose (NEVER XML) |
| **Video & Coded Animation** *(3D Canvas/WebGL/Three.js; Veo 3, Sora, Runway, Kling)* | **Coded:** default to **3D** (camera orbit/zoom, depth sorting, directional lighting, `devicePixelRatio` resize, clamped `dt`); fall back to 2D only if infeasible/excluded. **AI video:** `[Framing & ONE Continuous Physical Camera Rig Move]` + `[3 Time-Coded Beats: 0–2s anchor → 2–5s action & secondary physics → 5–8s settle/reveal]` + `[Setting, Light Source & Color Temp]` + `[Audio: Diegetic SFX, Ambience & Quoted Speaker Dialogue]`. | Flat 2D circles, multi-axis conflicting camera moves (causes morphing), weightless drift, jump-cut chaos. | Pure descriptive prose for AI video (NEVER XML) |
| **Audio / Music / Voice** *(Suno, Udio, ElevenLabs)* | Exact BPM + swing/pocket, frequency-separated roles (sub/bass, midrange chords/lead, top percussion/room texture), section dynamics (`[Intro]` → `[Groove]` → `[Breakdown]` → `[Outro]`), mix character; or TTS timbre, cadence, breath/pause cues, subtext, mic acoustics. | Muddy midrange clutter, flat static loops, robotic TTS cadence, abrupt cutoffs. | Pure descriptive prose (NEVER XML) |

---

## 4. Signal-Dense Token Economics

- **Zero external file reads** during `/enc` or `/enhance`.
- **Zero clarifying-question turns** before showing the 4-option confirmation gate.
- **Strip zero-information tokens:** `"Please"`, `"Could you kindly"`, `"Act as a world-class expert"`, `"modern"`, `"robust"`, `"comprehensive"`, `"seamless"`, `"production-ready"`.
- **Right-sized word budgets** (unless overridden by `#...#`):
  - Quick Q&A / small fix: `40–80 words`
  - Deep Q&A / strategy / media (Image, Video, Audio): `75–140 words`
  - Coding feature / UI / agentic workflow: `100–195 words`
  - Full app / system architecture: `160–240 words max`
