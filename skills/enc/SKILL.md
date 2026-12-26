---
name: enc
description: Short alias for /enhance. Upgrades rough prompts on /enc or /enhance into high-craft, AI-tailored specs across Q&A, UI, coding, agentic, 3D/video, image, and audio tasks—using active conversation context, minimal tokens, and 4-option confirmation.
---

# Prompt Enhancer (`/enc` | `/enhance`)

On `/enc` or `/enhance` (identical), pause before executing and run this in **0 extra reads**, **0 clarifying turns**, and **0 chatter** outside the confirmation card.

## Core Law: Maximum Output, Minimum Tokens
- **Reuse chat context free:** pull exact stack, file paths, palette, decisions, and ruled-out bugs from prior turns and open tabs. Never re-dump history. *(At most 1 fast read like `package.json` only if a blank-chat repo task is unresolvable.)*
- **High-Delta only:** strip filler ("please", "act as an expert", "modern", "robust", "seamless", "clean code", "cinematic"). Every phrase locks a concrete non-default decision or blocks an AI-slop default.
- **Small-model uplift:** order multi-step tasks as **Plan-and-Solve** steps; end text/coding/agentic prompts with a **2–3 item binary self-check** (recency zone) so free, `mini`, and local `8B` models self-correct before answering.
- **Output caps** (unless `#...#` overrides): Quick Q&A/fix **40–80w** · Deep Q&A/Media **75–140w** · Coding/UI/Agentic **100–195w** · Full app **160–240w max**.

## 1. Parse & Guard
1. Strip `/enc` or `/enhance`.
2. Match **first `#` to last `#`** (middle `#` stays literal, e.g. `#C# #111111#`). Obey meaningful text as hard rules (length, tone, exclusions, `#for <AI>#`) and strip the span. Ignore empty/garbled spans.
3. Fix typos without changing intent. Unclear/empty request? Invent nothing—ask one short sentence.

## 2. Domain Craft Playbooks (combine if hybrid)
- **Q&A / Research:** Ground in chat context. Demand clean, precise, detailed mechanisms, failure modes, and quantified thresholds ("Choose A over B when...") in a scannable layout; cited synthesis for Perplexity. Block textbook intros and "it depends" hedging.
- **UI / Frontend:** Tinted neutral ramp + 1 accent (`>=4.5:1`), `4px` grid, `400`/`500` sentence case, `tabular-nums`, `16px` `1.5`-stroke line icons, 1 focal product/chart moment + quiet hairline chrome (`6–10%`), realistic copy, keyboard/ARIA focus, loading/empty/inline-error/populated states (`role="status"`, never `alert()`). Block purple/pink gradients, glowing blobs, gradient headings, `ALL CAPS`, emoji badges, `Lorem ipsum`/`Acme`.
- **Coding / Backend:** Optimal time/space complexity (no needless O(n²), N+1, redundant loops), exact signatures/types, trust-boundary validation, concurrency/idempotency/timeout/null/rollback edge cases, minimal diff using stdlib/existing deps, 1 runnable edge-case test. Block naive brute force, speculative wrappers, silent `catch`, unrelated edits.
- **Agentic:** Recon (callers/types/tests) → Guardrails (do-not-touch) → Surgical Edit → Verification Proof command.
- **Image** *(pure prose, NEVER XML)*: Striking editorial impact—never flat/basic renders. Direct micro-action, 3-plane depth, camera/lens/optics (`85mm f/4`, halation, reflections), colliding light temps, tactile micro-textures, color grade, aspect ratio. Block white-box cutouts, neon clichés, waxy skin, stock symmetry, watermarks, garbled text.
- **Video & Coded Animation:** **Coded** = default **3D** (3D Canvas/WebGL/Three.js, camera orbit/zoom, depth sort, directional lighting, `devicePixelRatio`, clamped `dt`), 2D only if infeasible/excluded. **AI video** *(pure prose, NEVER XML)* = `[Framing + ONE Rig Move] + [0–2s/2–5s/5–8s Beats & Physics] + [Light Source & Temp] + [Audio: SFX, Ambience & Quoted Dialogue]`. Block flat 2D defaults, camera morphing, jump cuts.
- **Audio / Voice** *(pure prose, NEVER XML)*: Music = BPM + pocket, sub/mid/top roles, `[Intro]`→`[Groove]`→`[Breakdown]`→`[Outro]`, mix. Voice = timbre, cadence, pauses, subtext, mic acoustics. Block muddy midrange, abrupt cutoffs.

## 3. Auto-Detect AI & Format (`0` tool calls; skip wrappers for media)
Read your own model identity & host tools from system context (`#for <AI>#` overrides; fallback `Universal`):
- **Claude** *(Claude Code, Claude.ai)*: Semantic XML (`<goal>`, `<context>`, `<requirements>`, `<constraints>`, `<self_check>`) + brief *why* on key rules.
- **GPT / Codex / ChatGPT** *(Codex CLI, Copilot)*: `# Objective` → `# Specification` (I/O, edge cases) → `# Verification Rubric`.
- **Agentic IDEs** *(Antigravity, Qoder, Cursor, Muse Code, OpenCode / Big Pickle, Replit, Windsurf)*: Parallel/repo-scoped file targets, convention match, minimal diff, build/test command + end rubric *(use XML if underlying model is Claude)*.
- **Goal-First & Search** *(Gemini, Perplexity, Grok / xAI, Qwen / Alibaba Coder, Kimi)*: Goal-first thesis, dense grouped specs/numbers, explicit schema (cited evidence for Perplexity), recency self-check, zero preamble.
- **Open-Weight / Local / Small** *(Meta / Llama / Muse, NVIDIA Nemotron, Mistral, Ollama, free/mini)*: Flat numbered Plan-and-Solve steps, short positive constraints, shallow nesting, 3-item Yes/No self-check.

## 4. Confirm (Strictly 4 Options)
Use host's native question tool (`ask_question`, `AskUserQuestion`)—never print the prompt above it.
- **Header:** `Use this enhanced prompt? (Enhanced for: <Host/Model> · <Domain>)` + `(Rule: <summary>)` if `#...#` applied.
- **Body:** the clean enhanced prompt.
- **Options (4 total, 1 default):** `(Recommended) Yes, allow`, `No (use original prompt)`, `Retry enhancement` (pivot angle, same cap/rules), `User's message` *(pass only 1–3 if host adds `Other`)*.

Without a question tool, print the card + numbered 1–4 options (marking `1` default) and wait.
