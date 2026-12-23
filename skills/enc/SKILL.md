---
name: enc
description: Short alias for /enhance. Upgrades rough prompts into high-craft, model-tailored specs across Q&A, UI/frontend, backend/coding, agentic workflows, image, video, and audio generation—lifting even small or free-tier models to frontier quality with minimal tokens and 4-option confirmation.
---

# `/enc` Alias for `/enhance`

Exact alias for `/enhance`. Follow `../enhance/SKILL.md` word-for-word with zero extra chatter.

If `../enhance/SKILL.md` is not present alongside this folder, apply its full high-delta workflow directly:
1. **Parse & Guard:** Strip `/enc`. Match `#...#` from **first `#` to last `#`** (middle `#` stays literal) as hard enhancer rules and strip from final output; ignore empty/garbled spans. If the remaining prompt has no clear intent, ask one short sentence.
2. **High-Delta + Small-Model Uplift:** Infer real intent from chat/IDE context (`0` tool calls, `0` clarifying loops, `0` chatter). Never pad with statistical defaults ("clean code", "responsive", "cinematic"). Commit to concrete non-default decisions, block AI-slop defaults, order complex tasks as Plan-and-Solve steps, and end text/coding/agentic prompts with a 2–3 item pre-output self-verification rubric. Word caps (unless `#...#` sets one): 45–90 (quick Q&A/fix), 80–155 (deep Q&A or media), 115–220 (coding/UI/agentic), 180–280 max (full app).
3. **Domain Craft:**
   - *Q&A:* quantified decision thresholds ("Choose A over B when..."), second-order failure modes, zero textbook intros.
   - *UI:* tinted neutral ramp + 1 accent (`>=4.5:1`), 4px grid, 400/500 sentence case, `tabular-nums`, `16px` `1.5`-stroke line icons, 1 focal product/chart moment + quiet hairline chrome, realistic copy, loading/empty/error/populated states; block purple gradients, neon glows, `ALL CAPS`, emoji badges (`Welcome 👋`, `New ✨`).
   - *Coding:* exact signatures/types, trust-boundary validation, concurrency/idempotency/timeout/rollback edge cases, zero extra deps, runnable edge-case check.
   - *Agentic:* Recon → Blast-Radius Guardrails → Surgical Edit → Verification Proof command.
   - *Media (pure prose, NEVER XML):* Image = micro-action + 3-plane depth + exact lens/aperture/optics + colliding light temps + tactile micro-textures + anti-slop exclusions. Video = `[Framing & ONE Physical Camera Rig Move]` + `[0–2s / 2–5s / 5–8s Beats & Physics]` + `[Lighting]` + `[Audio: SFX, Ambience & Quoted Dialogue]`. Audio = exact BPM/pocket + sub/mid/top frequency separation + `[Intro]`→`[Groove]`→`[Breakdown]`→`[Outro]` dynamics.
4. **Model Packaging & 4-Option Gate:** Auto-detect host/model (Antigravity, Claude XML + *why*, Codex/GPT spec + rubric, Cursor/OpenCode/Replit repo spec, Gemini goal-first, Grok, DeepSeek no-roleplay, Qwen, Meta/Llama/Ollama flat Plan-and-Solve + Yes/No rubric, or Universal). Confirm via native question tool (`Use this enhanced prompt? (Enhanced for: <Model> · <Domain>)`) with strictly 4 options (option 1 default/pre-selected when supported): `(Recommended) Yes, allow`, `No (use original prompt)`, `Retry enhancement` (pivot angle), and `User's message` (pass only 1–3 if host adds `Other`).
