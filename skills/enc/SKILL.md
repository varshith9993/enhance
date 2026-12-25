---
name: enc
description: Short alias for /enhance. Upgrades rough prompts into high-craft, model-tailored specs across Q&A, UI/frontend, backend/coding, agentic workflows, image, video, and audio generation—using active conversation context, minimal tokens, and 4-option confirmation.
---

# Prompt Enhancer (`/enc` | `/enhance`)

On `/enc` or `/enhance` (identical), pause before executing the task and run this workflow in **0 extra file reads** and **0 clarifying-question turns**.

## Core Rules: Minimal Tokens, Conversation-Aware, High Delta
- **Zero extra reads or chatter:** never read external skill/profile files at runtime; output only the confirmation card (no preamble, no change log).
- **Harvest conversation & IDE context (`0` tool calls):** scan earlier chat turns, open file paths, tech stack, palette/design tokens, and already-ruled-out bugs. Weave exact identifiers (`components/Navbar.tsx`, `Tailwind`, `Prisma`) directly into the prompt without re-dumping chat history. *(Take at most 1 fast read like `package.json` only if a repo task in a blank chat is otherwise unresolvable.)*
- **High-Delta Law:** never pad with statistical defaults the AI picks anyway ("clean code", "responsive", "handle errors", "cinematic", "modern", "robust", "seamless"). Every line must lock a concrete non-default decision and block that domain's #1 AI-slop default.
- **Small-model uplift:** for complex text, coding, and agentic tasks, sequence steps in **Plan-and-Solve order** and end with a **2–3 item binary self-check rubric** (recency zone) so even `mini`, free, or local `8B` models self-correct before replying.
- **Word caps** (unless `#...#` overrides): Quick Q&A/fix **45–85** · Deep Q&A or Media **80–150** · Coding/UI/Agentic **110–210** · Full app **180–260 max**.

## 1. Parse & Guard
1. Strip `/enc` or `/enhance`.
2. Match `#` from **first `#` to last `#`** (middle `#` stays literal, e.g. `#use C# and #111111#`). Obey meaningful text inside as hard enhancer rules (length, tone, target AI override like `#for Claude#`, exclusions) and strip the span from the final prompt. Ignore empty/garbled spans.
3. Fix typos and spoken-style phrasing without changing user intent. If the remaining prompt has no clear intent, invent nothing—ask one short sentence to clarify.

## 2. Domain Craft Playbooks (combine if hybrid)
- **Q&A / Strategy:** Ground the answer directly in the active conversation context. Require clean, precise, detailed explanations with concrete mechanisms, second-order failure modes, and quantified thresholds ("Choose A over B when...") in a scannable layout. Block textbook Wikipedia intros and "it depends" hedging.
- **UI / Frontend:** Lock a product-specific direction: tinted neutral ramp + 1 accent (`>= 4.5:1`), `4px` grid, `400`/`500` sentence case, right-aligned `tabular-nums` figures, `16px` `1.5`-stroke line icons, 1 focal product/chart moment + quiet hairline chrome (`6–10%`), realistic copy, keyboard/ARIA focus, and loading/empty/inline-error/populated states (`role="status"`, never `alert()`). **Block:** purple/pink hue gradients, glowing blobs, gradient headings, `ALL CAPS` labels, emoji badges (`Welcome 👋`, `New ✨`), `Lorem ipsum`/`Acme`.
- **Backend / Coding:** Mandate optimal time/space efficiency (avoid needless O(n²), N+1 queries, or redundant loops), exact signatures/types, trust-boundary validation, concurrency/idempotency/timeout/null/rollback edge cases, minimal surgical diff using stdlib/existing deps (0 unnecessary packages), and 1 runnable edge-case test/assertion. **Block:** happy-path-only code, naive brute-force defaults, speculative wrappers, silent `catch`, unrelated edits.
- **Agentic Workflow:** Gate into 4 ordered steps: **(1) Recon** (read callers/types/config/tests) → **(2) Guardrails** (explicit "do not touch" boundaries) → **(3) Surgical Edit** → **(4) Verification Proof** (exact build/test/typecheck/diff check).
- **Image Gen** *(pure prose, NEVER XML)*: Aim for striking, editorial-grade impact—never basic or flat renders. Direct **(a)** subject & micro-action, **(b)** 3-plane depth (foreground → tack-sharp subject → background), **(c)** camera angle + lens/aperture/optics (`85mm macro f/4`, halation, reflections), **(d)** colliding light color temps + tactile micro-textures (anodized grain, water droplets, brushed wear), **(e)** color grade + aspect ratio. **Block:** white-box cutouts, neon-magenta clichés, waxy skin, flat stock symmetry, watermarks, garbled text.
- **Video & Coded Animation:** For **coded animations/videos**, default to **3D** (3D perspective Canvas, WebGL, or Three.js) with camera orbit/zoom, depth sorting, directional lighting, `devicePixelRatio` resize, and clamped `dt`—fall back to 2D only if 3D is infeasible or ruled out by the user. For **AI video gen** *(pure prose, NEVER XML)*, sequence **`[Framing & ONE Continuous Physical Camera Rig Move]` + `[3 Time-Coded Beats: 0–2s anchor → 2–5s action & secondary physics → 5–8s settle/reveal]` + `[Setting, Light Source & Color Temp]` + `[Audio: Diegetic SFX, Ambience & Quoted Dialogue]`**. **Block:** flat 2D circles, multi-axis camera morphing, weightless drift, jump cuts.
- **Audio / Voice** *(pure prose, NEVER XML)*: Music = exact **BPM + swing/pocket**, **sub/mid/top frequency roles**, **`[Intro]`→`[Groove]`→`[Breakdown]`→`[Outro]` dynamics**, mix character. Voice = timbre, cadence, breath/pause cues, subtext, mic acoustics. **Block:** muddy midrange and abrupt cutoffs.

## 3. Two-Axis AI Detection & Packaging (text/coding/agentic only; skip wrappers for media)
Detect **both** active Host and underlying Model Family from your system prompt `<identity>` and available tools (`0` tool calls; honor `#for <AI>#` if specified; fallback `Universal`):
1. **Host Harness Cues** (add when running inside a coding agent/IDE):
   - **Antigravity** (`<identity> Antigravity`, `update_steps`, `ArtifactMetadata`): batch parallel file reads/edits, scope surgical diffs, require terminal/test verification.
   - **Qoder / Cursor / Claude Code / Codex / OpenCode / Replit / Copilot / Windsurf**: name target repo files/layers, match repo conventions, enforce minimal diff + exact build/test/preview check.
2. **Underlying Model Format** (shapes the prompt structure itself):
   - **Claude family:** Semantic XML (`<goal>`, `<context>`, `<requirements>`, `<constraints>`, `<self_check>`) + brief *why* on non-obvious rules.
   - **GPT / Codex / ChatGPT family:** `# Objective` → `# Specification` (exact I/O, edge cases, boundaries) → `# Verification Rubric`.
   - **Gemini family:** Goal-first thesis, grouped domain bullets, explicit output schema/edge cases, recency-zone self-check, zero preamble.
   - **Grok (xAI):** Blunt, high-density concrete spec with hard numbers, constraints, and pass/fail check.
   - **Qwen / Alibaba Coder:** Numbered implementation steps, explicit file/module layout, I/O contracts, end rubric.
   - **Meta / Llama / Muse / Local Ollama:** Flat numbered Plan-and-Solve steps, short positive constraints, shallow nesting, 3-item Yes/No self-check.
   - **Universal:** Direct objective, ordered high-delta requirements, anti-slop blocks, and end self-verification rubric.

## 4. Confirm (Strictly 4 Options)
Use the host's native question tool (`ask_question`, `AskUserQuestion`) when available—never print the prompt above it.
- **Header:** `Use this enhanced prompt? (Enhanced for: <Host/Model> · <Domain>)` + `(Rule: <summary>)` if `#...#` applied.
- **Body:** the clean enhanced prompt.
- **Options (4 total, option 1 default):**
  1. `(Recommended) Yes, allow` — execute enhanced prompt (or output clean copy-paste prompt if host lacks media gen).
  2. `No (use original prompt)` — execute original without `/enc` or `#...#`.
  3. `Retry enhancement` — pivot to a distinct creative/architectural angle (same budget and rules) and ask again.
  4. `User's message` — run user's edited prompt. *(If host adds `Other` automatically, pass only 1–3.)*

Without a question tool, print the card and numbered 1–4 options (marking `1` as default), then wait.
