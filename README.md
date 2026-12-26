# enhance (`/enc` | `/enhance`)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Type: Zero-Code Skill](https://img.shields.io/badge/Type-Zero--Code%20Skill-green.svg)](skills/enhance/SKILL.md)
[![Models: Multi-AI](https://img.shields.io/badge/Models-Antigravity%20%7C%20Qoder%20%7C%20Claude%20%7C%20ChatGPT%20%7C%20Gemini%20%7C%20Perplexity%20%7C%20Grok%20%7C%20Qwen%20%7C%20Muse%20%7C%20More-orange.svg)](#supported-models--host-detection)
[![Token Overhead: Ultra-Low](https://img.shields.io/badge/Token%20Overhead-Ultra--Low-purple.svg)](#token-optimization)

A high-craft, zero-code AI skill that upgrades rough prompts right inside your active chat using **your past conversation context**, lifting even free, `mini`, or local `8B` models to frontier-grade output.

Both **`/enc`** and **`/enhance`** ship as separate skill entries, so **both appear in your `/` autocomplete menu** and run the exact same workflow. Your own AI reads your earlier messages in the session, locks in concrete engineering/design/directorial decisions instead of generic filler, packages the prompt for its own model family, and asks permission with **4 options** before executing anything.

Works across **UI & frontend**, **backend & algorithms**, **general Q&A & strategy**, **agentic repo workflows**, **image generation**, **video generation**, and **audio/music/voice**.

---

## Table of Contents

- [Installation (Every Tool & OS)](#installation-every-tool--os)
- [Why Conversation-Aware Enhancement Beats Other Enhancers](#why-conversation-aware-enhancement-beats-other-enhancers)
- [Live Before vs. After Proof (4 Domains)](#live-before-vs-after-proof-4-domains)
- [How `enhance` Compares](#how-enhance-compares)
- [How `enhance` Lifts Even Small Models to Frontier Quality](#how-enhance-lifts-even-small-models-to-frontier-quality)
- [Usage](#usage)
- [Exact Enhanced Prompts Behind All 7 Playbooks](#exact-enhanced-prompts-behind-all-7-playbooks)
- [Token Optimization](#token-optimization)
- [Supported Models & Host Detection](#supported-models--host-detection)
- [Proof: Research, Official Docs & Videos](#proof-research-official-docs--videos)
- [Repository Layout](#repository-layout)
- [Contributing & License](#contributing--license)

---

## Installation (Every Tool & OS)

### Option 1: Zero-Command Install — Just Ask Your AI (Mobile & Desktop)

The fastest way—works right inside **Antigravity**, **Qoder**, **Muse Code**, **Grok (Mobile & Web)**, **ChatGPT (Mobile & Web)**, **Perplexity**, **Claude Code**, **Cursor**, **Codex**, and **OpenCode**. Copy and paste this single prompt into your AI chat:

```text
Download and install the varshith9993/enhance GitHub skill (both skills/enhance and skills/enc) so I can use /enc and /enhance in my prompts.
```

What happens automatically:
- **Antigravity / Qoder / Muse Code / Claude Code / Cursor / Codex / OpenCode:** clones `varshith9993/enhance` and installs both `enhance` and `enc` into your global skills folder. **Close and reopen the app** so both appear in the `/` menu.
- **Grok (Mobile & Web):** installs both `enhance` and `enc` directly into its persistent `~/.grok/skills/` directory.
- **ChatGPT (Mobile & Web) / Gemini Web / Claude.ai:** fetches `skills/enhance/SKILL.md` live from GitHub and activates `/enc` and `/enhance` in your chat. *(To keep it permanent across every new chat, paste `skills/enhance/SKILL.md` into Custom Instructions / Personal Preferences / Gems below.)*

---

### Option 2: One-Line Terminal Install (`npx skills`)
Works identically on **Windows, macOS, and Linux**. Installs both `/enc` and `/enhance` non-interactively (never hangs on a prompt):

```bash
npx skills add varshith9993/enhance -g --all --yes
```

Project-only install (current repo only):

```bash
npx skills add varshith9993/enhance --all --yes
```

> **Important:** After any IDE/CLI install, **completely close and reopen your IDE or AI app** (do not just open a new tab). Most tools scan their skills folder only at startup—restarting is required for `/enc` and `/enhance` to show up in the `/` autocomplete menu.

---

### Direct Global Install (Antigravity, Qoder, Claude Code, Cursor, Codex, OpenCode, Gemini CLI)

Each command installs **both** `enhance/` and `enc/` into the exact global folder that tool scans and overwrites any older copy cleanly.

#### Antigravity (`~/.gemini/config/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.gemini\config\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.gemini/config/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Qoder (`~/.qoder/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.qoder\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.qoder/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Claude Code (`~/.claude/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.claude\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.claude/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Cursor (`~/.cursor/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.cursor\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.cursor/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Codex CLI (`~/.codex/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.codex\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.codex/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### OpenCode (`~/.config/opencode/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.config\opencode\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.config/opencode/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

#### Gemini CLI (`~/.gemini/skills/`)

**Windows (PowerShell):**
```powershell
$t="$env:TEMP\enhance-skill"; Remove-Item $t -Recurse -Force -EA 0; git clone --depth 1 https://github.com/varshith9993/enhance.git $t; $d="$HOME\.gemini\skills"; New-Item -ItemType Directory -Force $d | Out-Null; Remove-Item "$d\enhance","$d\enc" -Recurse -Force -EA 0; Copy-Item "$t\skills\enhance","$t\skills\enc" $d -Recurse -Force; Remove-Item $t -Recurse -Force
```

**macOS / Linux:**
```bash
t="$(mktemp -d)" && git clone --depth 1 https://github.com/varshith9993/enhance.git "$t" && d="$HOME/.gemini/skills" && mkdir -p "$d" && rm -rf "$d/enhance" "$d/enc" && cp -r "$t/skills/enhance" "$t/skills/enc" "$d/" && rm -rf "$t"
```

> **Remember:** Close and reopen the tool after installing so `/enc` and `/enhance` appear in the `/` menu.

---

### Web Chats, Cloud IDEs & Free Plans

Load [`skills/enhance/SKILL.md`](skills/enhance/SKILL.md) once on any web platform:

| Platform | How to Add |
|---|---|
| **Claude.ai (Free & Paid)** | **Option A (Skill ZIP):** Enable **Settings → Capabilities → Code execution and file creation**, zip the `skills/enhance/` folder (folder at ZIP root), then open **Customize → Skills → Add skill** and upload it. **Option B (Instant, works everywhere):** Paste `skills/enhance/SKILL.md` into **Settings → Profile → Personal preferences**. |
| **ChatGPT** | Paste `skills/enhance/SKILL.md` into **Settings → Personalization → Custom Instructions** (or a Project / Custom GPT). |
| **Gemini Web** | Paste `skills/enhance/SKILL.md` into a **Gem** (or **Saved Info**). |
| **Grok (xAI — Mobile & Web)** | Send the zero-command install prompt above (`Download and install the varshith9993/enhance GitHub skill...`)—Grok installs both `enhance` and `enc` into `~/.grok/skills/` persistently. Or paste `skills/enhance/SKILL.md` into Custom Instructions. |
| **Perplexity** | Create a **Space** and paste `skills/enhance/SKILL.md` into its **Custom Instructions**, or send the zero-command install prompt inside a thread. |
| **Meta AI / Muse / Muse Code** | Paste `skills/enhance/SKILL.md` at the start of a chat or saved instructions slot (in Muse Code, place in your project/global skills folder). |
| **Qwen Chat / Alibaba Coder** | Paste `skills/enhance/SKILL.md` into **Custom Roles** / system instructions. |
| **Replit Agent** | Paste `skills/enhance/SKILL.md` into **Workspace Settings → Agent Customization → Custom Instructions** (or `replit.md`). |

---

### Local Models (Ollama) & Any SDK / API

**Ollama (`Modelfile`):**
```dockerfile
FROM qwen2.5-coder
SYSTEM """
<paste contents of skills/enhance/SKILL.md here>
"""
```

Build and run in terminal (Windows, macOS, and Linux):
```bash
ollama create my-enhancer -f ./Modelfile
ollama run my-enhancer
```

**Any SDK / API (OpenAI, Anthropic, Gemini, Qoder, Perplexity, Qwen, Grok, Muse / Meta / Llama, NVIDIA Nemotron, Mistral, Kimi):**
Pass `skills/enhance/SKILL.md` in the `system` message:
```json
[
  { "role": "system", "content": "<contents of skills/enhance/SKILL.md>" },
  { "role": "user", "content": "build a login page /enc" }
]
```

---

## Why Conversation-Aware Enhancement Beats Other Enhancers

External prompt-enhancer websites, browser popups, and stateless CLI rewriters only see the **one line you just typed**. They have zero idea what stack you chose 5 messages ago, which file you are editing, or what bug you already ruled out.

Because `varshith9993/enhance` runs **directly inside your active AI session**, it reads your past conversation automatically at **0 extra tokens and 0 clarifying questions**—turning a 6-word follow-up into a surgical, project-accurate specification.

### Concrete Multi-Turn Proof

Suppose earlier in your chat you set up a **Next.js App Router** project with **Tailwind CSS**, **Lucide icons**, and `components/Navbar.tsx`. On Turn 3 you simply type:

```text
add a dark mode toggle to the navbar /enc
```

| Stateless / External Prompt Enhancer | `varshith9993/enhance` (Past-Conversation Aware) |
|---|---|
| Does not know your framework, styling setup, or file path. Outputs generic boilerplate (*"Create a toggle button using HTML/CSS variables and JavaScript `classList.toggle`..."*). | Sees your earlier turns automatically. Targets `components/Navbar.tsx` using **Next.js App Router + Tailwind `dark:` class + `next-themes` + Lucide `Sun`/`Moon` `16px` icons**, prevents SSR hydration flash, and preserves your existing navbar layout. |
| Forces you to copy-paste back into your IDE and spend **2–3 extra correction turns** fixing framework mismatches. | Runs in place with 1 click (`Yes, allow`) and lands the right edit on the **first pass**. |

---

## Live Before vs. After Proof (4 Domains)

### 1. Coding & UI Generation — `"build a login page"`

*(Real HTML pages generated from `"build a login page"` without `/enc` vs. with `/enc`. Click the live links below to inspect both in your browser.)*

| Without `/enc` (Raw Prompt) | With `/enc` (Enhanced Prompt → Lumio Login) |
|---|---|
| ![Login page without /enc](assets/login-before.png) | ![Login page with /enc](assets/login-after.png) |
| [**▶ Open Live Raw Login**](https://htmlpreview.github.io/?https://github.com/varshith9993/enhance/blob/main/demos/login-without-enc.html) · [View HTML](demos/login-without-enc.html) | [**▶ Open Live Lumio `/enc` Login**](https://htmlpreview.github.io/?https://github.com/varshith9993/enhance/blob/main/demos/login-with-enc.html) · [View HTML](demos/login-with-enc.html) |
| Plain 350px white box on a basic gradient, Arial font, two bare inputs, `alert("Login button clicked!")`, no password toggle, no Remember me, no Forgot password, no OAuth, no loading or inline feedback, not responsive. | Full split-screen **Lumio** layout (`DM Sans` + `Manrope`), branded hero panel with animated orbit, `SHOW/HIDE` password toggle, `minlength="8"` validation, Remember me + Forgot password, disabled loading state (`"Please wait..."`), accessible `role="status"` inline feedback, Google OAuth button, and mobile breakpoints. |

---

### 2. Image Generation — `"product photo of wireless headphones"`

| Without `/enc` (Raw Prompt) | With `/enc` (High-Delta Image Playbook) |
|---|---|
| ![Headphones without /enc](assets/headphones-before.jpg) | ![Headphones with /enc](assets/headphones-after.jpg) |
| Center-locked stock catalog render on a plain gray block, flat uniform lighting, generic plastic shell. | Low-angle `85mm f/4` macro on wet split-face black basalt, water droplets beading on anodized gunmetal and micro-perforated acoustic grille, `3200K` bronze rim light against cool slate fill, subtle foreground mist for 3-plane depth. |

---

### 3. Interactive Coded Animation (2D vs. 3D) — `"create a code for animation of solar system of all planets with its moons revolving around sun."`

*(Real single-file HTML animations generated from the same request without `/enc` vs. with `/enc`. Click the live links to drag, orbit, and zoom both in your browser.)*

| Without `/enc` (Flat 2D CSS Orbits) | With `/enc` (Interactive 3D Canvas Simulation) |
|---|---|
| ![2D Solar System without /enc](assets/video-before.gif) | ![3D Solar System with /enc](assets/video-after.gif) |
| [**▶ Launch Live 2D Demo**](https://htmlpreview.github.io/?https://github.com/varshith9993/enhance/blob/main/demos/solar-2d-without-enc.html) · [View 2D Code](demos/solar-2d-without-enc.html) | [**▶ Launch Live 3D Demo (Drag & Zoom)**](https://htmlpreview.github.io/?https://github.com/varshith9993/enhance/blob/main/demos/solar-3d-with-enc.html) · [View 3D Code](demos/solar-3d-with-enc.html) |
| Flat top-down 2D CSS circles, fixed camera angle (no 3D tilt or drag-to-orbit), simple flat ring on Saturn, basic scale zoom, no hover telemetry, no asteroid belt, no orbit/label toggles. | **Full 3D perspective Canvas engine:** drag-to-orbit yaw/pitch camera, scroll zoom, 340-star 3D celestial sphere, 200-rock 3D asteroid belt, tilted 3D planetary & moon orbits (including retrograde Triton), back/front occluding Saturn & Uranus rings, Sun-facing directional shading, hover tooltips (AU distance, orbital period, moons), `Space` to pause, orbit/label toggles, and `devicePixelRatio` resize handling. |

---

### 4. General Question Answering — `"is storing JWT in localStorage safe?"`

Even on a fast `mini` or free-tier model, `/enc` eliminates textbook fluff and forces concrete mechanisms, thresholds, and self-verification:

| Without `/enc` (Typical Raw Answer) | With `/enc` (Enhanced Prompt → Resulting Answer) |
|---|---|
| *"JSON Web Tokens (JWT) are an open industry standard (RFC 7519) used for securely transmitting information between parties as a JSON object. Storing JWTs in `localStorage` is convenient across page reloads, though it has pros and cons regarding XSS and CSRF. Depending on your specific security requirements, you may want to consider cookies or other approaches..."* <br><br>*(160+ words of Wikipedia definitions and "it depends" hedging—no concrete architecture decision.)* | **Verdict:** Unsafe for any app rendering untrusted user content, third-party analytics/chat scripts, or rich Markdown—**one XSS payload (`localStorage.getItem`) silently exfiltrates every active token.**<br><br>**Architecture rule by stack:**<br>1. **Same-site web app / SSR:** Store session or refresh token in `Set-Cookie: HttpOnly; Secure; SameSite=Lax; Path=/api/auth` (blocks JS read completely) + verify `Origin`/CSRF header on state-changing routes.<br>2. **SPA + separate API domain:** Keep short-lived access JWT (`<= 10 min`) **in JS memory only** (closure/store variable, never `localStorage`), paired with an `HttpOnly` rotating refresh-token cookie.<br>3. **Only acceptable `localStorage` case:** Throwaway local prototypes with zero third-party scripts, strict CSP (`script-src 'self'`), and no sensitive user/billing data. |

---

## How `enhance` Compares

| Feature | `varshith9993/enhance` | `nidhinjs/prompt-master` | `github/awesome-copilot` | `krunalkanojiya22/prompt-enhancer` | `stitch-skills` / `open-design` |
|---|---|---|---|---|---|
| **Primary focus** | High-delta, low-token, in-place enhancer + small-model uplift | Multi-tool prompt generator (30+ platforms) | General Copilot chat prompt optimizer | Messy / spoken rough ideas | UI/UX & frontend design prompts |
| **Past-conversation aware** | **Yes** (reuses full chat history + active files at 0 extra turns) | Limited (asks upfront questions) | Builds from editor context | Draft-focused | Uses `DESIGN.md` context |
| **Anti-slop craft rules** | **Built-in across all 7 playbooks** | Filler stripping + templates | General clarity cleanup | General structured draft | UI/UX visual vocabulary only |
| **Small / free-tier model uplift** | **Plan-and-Solve + end self-check rubric** | Model recency hints | No | No | No |
| **Host & model auto-detection** | **Antigravity, Qoder, Muse Code, Claude, Codex, Cursor, OpenCode / Big Pickle, Gemini, Perplexity, Grok, Qwen, Nemotron, Mistral, Kimi, Llama** | Routes via external reference files | Mostly model-agnostic | General draft | Design-system / Stitch focused |
| **Clarifying questions** | **No** (zero extra turns) | Yes (up to 3 questions) | No | Minimal | No |
| **Inline `#...#` rules** | **Yes** (literal middle `#`) | No | No | No | No |
| **4-option in-place gate** | **Yes** (Allow / Original / Retry angle / Edit) | No (outputs draft) | No (single copy block) | No (outputs draft) | No (outputs spec) |
| **Both `/enc` & `/enhance` autocomplete** | **Yes** (`skills/enc` + `skills/enhance`) | No | No | No | No |

---

## How `enhance` Lifts Even Small Models to Frontier Quality

Most prompt rewriters turn a 5-word request into 150 words of **statistical defaults** (*"build a modern, clean, responsive UI with robust error handling"*). Because AI models already default to their statistical average, repeating defaults wastes tokens and produces the exact same output.

Smaller, faster, or free-tier models (`mini`, `flash-lite`, `Haiku`, local `8B–14B` Ollama models) also fail for a second reason: they stream tokens immediately without decomposing sub-steps or checking edge cases.

`enhance` fixes both in ~100–200 high-density words:

1. **High-Delta Craft Decisions + Anti-Slop Blocks:** Every line commits to a specific architectural, visual, analytical, or optical choice the raw prompt left open, and explicitly blocks that domain's #1 AI-slop failure mode.
2. **Plan-and-Solve Ordering:** Complex coding, Q&A, and agentic requests are sequenced into ordered steps so lower-tier models never drop middle constraints.
3. **Recency-Zone Self-Verification Rubric:** Text, coding, and agentic prompts end with a 2–3 item binary self-check (*"Before finalizing, verify..."*) right where transformer attention is strongest, forcing smaller models to catch missing edge cases before replying.
4. **Session & IDE Context Harvesting (`0` extra turns):** Reuses your current conversation, active open files, tech stack, and design tokens automatically without interrogating you with clarifying questions.

---

## Usage

Add `/enc` or `/enhance` anywhere in your message. Both trigger the exact same workflow:

```text
build a login page /enc
```

```text
is storing JWT in localStorage safe? /enhance
```

### The 4-Option Confirmation Gate

The AI pauses before executing and opens a confirmation card labeled `Enhanced for: <Model> · <Domain>` with strictly 4 options:

| Option | What Happens |
|---|---|
| **Yes, allow** | Executes the enhanced prompt immediately (or outputs a clean copy-paste prompt when the host lacks media generation). |
| **No (use original prompt)** | Skips the enhancement and executes your original message as sent. |
| **Retry enhancement** | Pivots to a noticeably different creative or architectural angle (same budget and rules) and asks again. |
| **User's message** | Runs your own custom edited prompt instead. |

### Inline Rules with `#...#`

Wrap instructions meant *for the enhancer* between `#` and `#`. They steer the rewrite and are stripped out of the final prompt:

```text
build a login page
#under 150 words, dark graphite theme, React + Tailwind only# /enc
```

```text
write a REST endpoint for user profiles
#use C# and keep accent hex at #111111# /enc
```

Parsing rules:
- Matches from the **first `#` to the last `#`**. Any `#` characters in the middle stay literal text (`C#` and hex codes like `#111111` work normally).
- Empty or garbled `#...#` spans are ignored safely.
- Empty or unrecognizable main prompts never hallucinate a fake task—the AI asks one short sentence to clarify.

---

## Exact Enhanced Prompts Behind All 7 Playbooks

### 1. UI / Frontend — Login Page (Tailored per Model)

Raw input:
```text
build a login page /enc
```

**Antigravity / Qoder / Codex / Cursor** (spec-driven + craft tokens + end rubric):
```markdown
Goal: Build a responsive two-column sign-in page with a branded hero panel on the left and a clean authentication form on the right.
- Layout & type: clean split card on a soft neutral backdrop, responsive single-column collapse below 850px, deliberate typography hierarchy, accessible labels, and visible keyboard focus states.
- Auth controls: email input (`autocomplete="email"`), password input (`minlength="8"`) with `SHOW/HIDE` toggle, Remember me checkbox, Forgot password link, Google OAuth button, and Terms/Privacy footer.
- Interactive states: client-side validity checks, submit loading lock (`"Please wait..."`) preventing duplicate clicks, and accessible `role="status"` inline error/success feedback (never `alert()`).
Self-check before finalizing: verify password visibility toggle, disabled submit state, and mobile viewport layout.
```

**Claude** (semantic XML + *why* behind constraints):
```xml
<goal>Build a responsive two-column sign-in page with a branded hero panel and clean email/password form.</goal>
<requirements>
- Left hero panel with clear typography hierarchy and subtle visual anchor; right form panel with Email, Password (`SHOW/HIDE` toggle, `minlength="8"`), Remember me, Forgot password, primary Sign In button, and Google OAuth option.
- Interactive states: prevent duplicate submits with a disabled loading label, render accessible `role="status"` inline feedback instead of `alert()`, and collapse cleanly on mobile (`< 850px`).
</requirements>
<constraints>Accessible labels, clear keyboard focus rings, zero unstyled browser popups.</constraints>
<self_check>Confirm password toggle, loading lock, ARIA status region, and mobile breakpoint work cleanly.</self_check>
```

### 2. Image Generation — Headphones (Produces Proof #2 Above)

Raw input:
```text
product photo of wireless headphones /enc
```

Enhanced prompt (pure descriptive prose—never XML):
```text
Three-quarter low-angle macro hero shot of matte anodized gunmetal over-ear wireless headphones resting at an angle on wet split-face black basalt stone, fine water droplets clinging to the machined aluminum yoke and micro-perforated stainless acoustic grille, memory-foam lambskin earcup catching a crisp warm 3200K bronze rim light from camera-left against a cool slate ambient fill, subtle wisp of mist drifting across the stone foreground for 3-plane depth, shot on medium-format 85mm macro at f/4, tack-sharp knurled volume dial texture with creamy dark falloff behind, editorial industrial-design campaign color grade, 16:9 composition, no floating white-background cutout, no fake neon gamer RGB glow, no text or watermarks.
```

### 3. Interactive Coded Animation — 2D vs. 3D Solar System (Produces Proof #3 Above)

Normal prompt (without `/enc` → produced the flat 2D CSS version):
```text
create a code for animation of solar system of all planets with its moons revolving around sun.
```

Enhanced prompt (with `/enc` → produced the interactive 3D Canvas simulation):
```markdown
Goal: Build a self-contained single-file HTML/CSS/JS animated 3D Canvas solar system simulation showing the Sun, all eight planets, and their major moons orbiting smoothly.

Requirements:
- Render the Sun (glow + corona) at center on a subtle starfield background.
- Include all 8 planets (Mercury–Neptune) with distinct colors, relative sizes, orbital speeds, orbit paths, and Saturn's rings.
- Animate major moons orbiting parent planets (Earth: Moon; Mars: Phobos, Deimos; Jupiter: Io, Europa, Ganymede, Callisto; Saturn: Titan, Enceladus; Uranus: Titania, Oberon; Neptune: Triton).
- Controls: play/pause, speed slider, orbit/label toggles, reset view.
- Edge cases: responsive resize with devicePixelRatio, requestAnimationFrame with clamped delta time, non-linear spacing/sizing so inner orbits stay readable.
```

*(Try both live: [**2D Without `/enc`**](https://htmlpreview.github.io/?https://github.com/varshith9993/enhance/blob/main/demos/solar-2d-without-enc.html) vs. [**3D With `/enc`**](https://htmlpreview.github.io/?https://github.com/varshith9993/enhance/blob/main/demos/solar-3d-with-enc.html). For AI video generators like Veo 3, Sora, Runway, and Kling, `/enc` switches automatically to pure director prose: `[Framing & ONE Continuous Physical Camera Rig Move]` + `[3 Time-Coded Beats: 0–2s → 2–5s → 5–8s]` + `[Setting & Light Color Temp]` + `[Audio: Diegetic SFX, Ambience & Quoted Dialogue]`.)*

### 4. General Q&A — Security Decision (Produces Proof #4 Above)

Raw input:
```text
is storing JWT in localStorage safe? /enc
```

Enhanced prompt:
```markdown
Answer whether storing JWTs in browser `localStorage` is safe for a production web application.
1. Skip textbook RFC 7519 definitions of what a JWT is.
2. State the exact verdict upfront and explain the concrete XSS exfiltration mechanism vs. `HttpOnly; Secure; SameSite` cookie + CSRF tradeoffs.
3. Give clear architecture decision rules across 3 setups: (a) same-site SSR/web app, (b) SPA calling a separate API domain (in-memory access token + `HttpOnly` rotating refresh cookie), and (c) the narrow conditions where `localStorage` is acceptable.
Self-check before finalizing: verify zero generic intro fluff and that every recommendation specifies exact cookie flags or token lifetimes.
```

### 5. Backend / Systems Coding

Raw input:
```text
write a stripe webhook handler /enc
```

Enhanced prompt:
```markdown
Implement an idempotent Stripe webhook endpoint using the project's existing server framework and official Stripe SDK.
1. Trust boundary: read the raw unparsed request buffer and verify `stripe-signature` against `STRIPE_WEBHOOK_SECRET` before any JSON parse; return `400` immediately on missing/invalid signatures.
2. Atomic idempotency: insert `event.id` into a unique DB constraint inside the same database transaction as order/subscription state mutations; return `200` without re-running side effects when `event.id` already exists.
3. Retry semantics: return `200` for unhandled event types, `500` on transient DB/network failures so Stripe retries safely, and log structured context without swallowing errors.
4. Verification: include a runnable test proving duplicate `event.id` delivery mutates state once and bad signatures return `400`.
```

### 6. Agentic / Repo Workflow

Raw input:
```text
fix the auth token refresh race condition across tabs /enc
```

Enhanced prompt:
```markdown
Goal: Eliminate concurrent refresh-token rotation races across in-tab parallel requests and multiple open browser tabs.
1. Recon: read the auth client, HTTP 401 interceptor, token persistence module, and existing auth tests to map every caller before editing.
2. Guardrails: do not modify login/signup UI, public route paths, or unrelated middleware.
3. Surgical fix: deduplicate concurrent in-tab 401 refreshes behind one shared in-flight promise, and coordinate cross-tab token rotation via `BroadcastChannel` / storage lock fallback so only one tab rotates the refresh token while peer tabs await the new session.
4. Verification proof: add a concurrency test firing 5 simultaneous `401` responses, confirm the refresh endpoint runs once, all 5 requests replay cleanly, and existing tests + typecheck pass.
```

### 7. Audio / Music / Voice (Suno, Udio, ElevenLabs)

Raw input:
```text
lofi beat for late night coding /enc
```

Enhanced prompt:
```text
Instrumental lofi hip-hop beat for deep late-night focus, 76 BPM with a relaxed behind-the-beat MPC swing pocket. Frequency separation: warm mono sub-bass foundation, Rhodes Mk1 minor-9th chords with subtle tape wow in the midrange, dry brushed snare and unquantized hi-hats with soft rain-on-glass room ambience on top. Arrangement: [Intro] 4-bar sparse Rhodes and vinyl crackle -> [Groove] full warm drum pocket enters -> [Breakdown] 4-bar low-pass filter drop stripping drums -> [Outro] clean natural chord decay. Warm cassette saturation, uncluttered midrange, zero vocals, no harsh treble spikes or abrupt cutoff.
```

---

## Token Optimization

`enhance` maximizes output quality per token by removing multi-turn overhead and filler:

| Optimization | How It Saves Tokens While Maximizing Quality |
|---|---|
| **Zero external file reads** | Both [`skills/enhance/SKILL.md`](skills/enhance/SKILL.md) and [`skills/enc/SKILL.md`](skills/enc/SKILL.md) (~775 words) are 100% self-contained. Running `/enc` or `/enhance` never triggers extra file-read tool calls that re-send your whole chat history. |
| **Zero clarifying-question loops** | Harvests active chat/IDE context directly instead of burning 1–3 multi-thousand-token Q&A turns before showing the prompt. |
| **100% high-delta words** | Strips polite fluff (*"please"*, *"act as an expert"*) and average filler (*"modern"*, *"robust"*, *"seamless"*); every word locks a concrete decision or blocks an AI-slop default. |
| **Right-sized word caps** | **40–80 words** (quick Q&A/fix), **75–140 words** (deep Q&A or Image/Video/Audio), **100–195 words** (coding/UI/agentic), **160–240 words max** (full app). |
| **Eliminates rework loops** | Spending ~100–160 high-craft tokens once prevents 3–5 multi-thousand-token *"fix the broken design / missing edge case"* turns. |

---

## Supported Models & Host Detection

- **Two-axis zero-token detection (Host Harness + Underlying Model Family):**
  1. **Host Harness Cues:** Detects **Antigravity**, **Qoder**, **Muse Code**, **Cursor**, **Claude Code**, **Codex**, **OpenCode / Big Pickle**, **Replit Agent**, **GitHub Copilot**, and **Windsurf** directly from tool signatures at `0` tool calls.
  2. **Underlying Model Format:** Shapes the prompt for the active model family—**Claude** (semantic XML + *why*), **GPT / Codex / ChatGPT** (`# Objective` → `# Specification` → `# Verification Rubric`), **Gemini** (goal-first + recency rubric), **Perplexity** (source-grounded synthesis & citations), **Grok (xAI)** (blunt high-density spec), **Qwen / Alibaba Coder** (ordered step plan + explicit file/I/O layout), **Kimi** (goal-first + dense schema), **Meta AI / Llama / Muse / NVIDIA Nemotron / Mistral / Local Ollama** (flat Plan-and-Solve + 3-item Yes/No rubric), or `Universal` fallback. (You can also force a target anytime via `#for Claude#`, `#for Perplexity#`, `#for Veo 3#`, etc.)
- Extended reference: [profiles/model-profiles.md](profiles/model-profiles.md).

---

## Proof: Research, Official Docs & Videos

### Peer-Reviewed & arXiv Research
- **Sclar et al. (ICLR 2024)** — [*Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design*](https://arxiv.org/abs/2310.11324): Meaning-preserving prompt formatting changes alone swung accuracy by up to **76 points** on LLaMA-2-13B, and models correlated poorly on which format performed best.
- **He et al. (2024)** — [*Does Prompt Formatting Have Any Impact on LLM Performance?*](https://arxiv.org/abs/2411.10541): Identical task content formatted across plain text, Markdown, JSON, and YAML produced up to **40% variance** on GPT-3.5-turbo, with no single format winning across every model and task.
- **Wang et al. (ACL 2023)** — [*Plan-and-Solve Prompting: Improving Zero-Shot Chain-of-Thought Reasoning by Large Language Models*](https://arxiv.org/abs/2305.04091): Explicitly decomposing tasks into planning before execution consistently closes reasoning and missing-step errors, particularly on smaller models.

### Official Model-Lab Prompting Guides
- [Anthropic — Prompt Engineering Overview & XML Structuring](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags)
- [OpenAI — Prompt Engineering & GPT-4.1 Cookbook Guide](https://cookbook.openai.com/examples/gpt4-1_prompting_guide)
- [Google — Gemini Prompt Design Strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)

### Official Video Channels & Talks
- [Anthropic (@anthropic-ai)](https://www.youtube.com/@anthropic-ai) — search *"Prompting 101 | Code w/ Claude"* for Anthropic Applied AI's live before/after prompting workshop.
- [OpenAI (@OpenAI)](https://www.youtube.com/@OpenAI) — developer workshops covering task specification, agentic persistence, and evaluation.
- [Google for Developers (@GoogleDevelopers)](https://www.youtube.com/@GoogleDevelopers) — Gemini & Veo directorial prompting sessions.

---

## Repository Layout

```text
enhance/
├── skills/
│   ├── enhance/
│   │   └── SKILL.md              # Self-contained /enhance runtime engine (0 extra reads)
│   └── enc/
│       └── SKILL.md              # Self-contained /enc runtime engine (0 extra reads)
├── profiles/
│   └── model-profiles.md         # Extended model & high-craft domain reference (docs only)
├── demos/
│   ├── login-without-enc.html    # Live demo: raw HTML login page
│   ├── login-with-enc.html       # Live demo: /enc Lumio login page
│   ├── solar-2d-without-enc.html # Live demo: 2D CSS solar system
│   └── solar-3d-with-enc.html    # Live demo: /enc 3D Canvas solar system
├── assets/
│   ├── login-before.png          # Live proof: raw login page UI
│   ├── login-after.png           # Live proof: /enc Lumio login page UI
│   ├── headphones-before.jpg     # Live proof: raw headphones image
│   ├── headphones-after.jpg      # Live proof: /enc headphones image
│   ├── video-before.gif          # Live proof: 2D solar system without /enc
│   ├── video-after.gif           # Live proof: 3D solar system with /enc
│   └── README.md                 # Asset details
├── README.md
├── .gitignore
└── LICENSE
```

## Contributing & License

Pull requests that sharpen a domain playbook, tighten token density, or add a verified model profile are welcome. Keep `skills/enhance/SKILL.md` self-contained so runtime overhead stays near zero.

Released under the [MIT License](LICENSE).
