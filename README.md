# enhance (`/enc` | `/enhance`)

Zero-code AI skill that rewrites rough prompts right inside your active chat before your AI runs them.

Type what you want and add `/enc` or `/enhance`—both commands work the exact same way. Instead of burning turns on a vague prompt, your own AI tightens it using the conversation you're already in, formats it for its own model family, and asks permission with 4 options.

## Why this works

- **Knows your conversation:** Because it runs inside your current AI session, it already sees your stack, file paths, and earlier decisions. No copy-pasting into a separate prompt-rewriter website.
- **Tuned to each AI:** Different models respond best to different prompt structures (XML sections for Claude, tight specs and checks for Codex/Cursor/OpenCode, direct goal-first bullets for Gemini, Grok, Qwen, and Meta/Llama/Muse).
- **Low token cost:** Built to stay small so enhancing doesn't eat your context window or budget.

## How to use

Add `/enc` or `/enhance` anywhere in your message:

```text
build an ecommerce site using react and node /enc
```

```text
fix the cart total bug on mobile /enhance
```

The AI pauses, rewrites your prompt, and opens a confirmation prompt labeled `Enhanced for: <Model>` with **strictly 4 options**:

1. **Yes, allow** — run the enhanced prompt.
2. **No (use original prompt)** — ignore the enhancement and run what you originally typed.
3. **Retry enhancement** — generate a different version and ask again.
4. **User's message** — type your own edited prompt instead.

### Inline rules with `#...#`

Put instructions meant *for the enhancer* between `#` and `#`. They control how the prompt gets rewritten and get stripped out of the final version.

```text
build a login page.
#100-150 words, no social login, focus on accessibility# /enc
```

Parsing rules:
- Matches from the **first `#` to the last `#`**. Extra `#` symbols in the middle stay literal text.
- If the text inside `#...#` has no meaningful instruction (like `#j5i#ern#oro#`), it gets ignored and the prompt enhances normally.
- If the main prompt itself is empty or gibberish (like `hegdn jw sdnrijekdmlds n /enc`), the AI won't invent a fake task—it asks you to state what you want.

## How it saves tokens

- **Zero extra file reads:** The model profile lookup table lives directly inside `SKILL.md` (~380 words total). Firing `/enc` does not trigger extra tool calls that re-send your entire conversation history.
- **Proportional output caps:** Unless you set a length with `#...#`, enhanced prompts stay tight:
  - Small task: 40–80 words
  - Medium feature: 80–150 words
  - Full app: 150–230 words max
- **No filler:** Drops vague fluff ("modern", "robust", "comprehensive", "production-ready") so every token carries a real requirement or check.
- **Reuses chat context:** References decisions already in the conversation instead of repeating them.
- **Fewer fix-it loops:** Spending ~80–150 tokens once up front avoids multiple back-and-forth turns that each re-send thousands of tokens of context.

## Before vs. after (same raw prompt, tailored per AI)

Raw input:
```text
build a login page #under 80 words# /enc
```

**Claude** (XML sections, brief *why* on key constraints):
```xml
<goal>Build a responsive login page with email and password sign-in.</goal>
<requirements>
- Email/password inputs, show/hide password toggle, Remember me checkbox, Submit button.
- Inline validation (required fields, email format, min password length) preserving typed values on error so users don't retype.
- Submit loading state disabling double clicks, plus invalid-credentials message.
- Links for Forgot password and Create account.
</requirements>
<constraints>Accessible labels, logical tab order, Enter-key submit.</constraints>
<output>Single modular component with separated validation logic.</output>
```

**Codex / Cursor** (tight spec, clear checks):
```markdown
Build a responsive login page component (email, password).
- Controls: show/hide toggle, Remember me checkbox, Submit, Forgot password & Create account links.
- Validation: inline errors for empty, bad email, short password; keep user input.
- States: loading disables repeat submit; clear invalid-credentials error.
- Accessibility: labels, tab order, Enter submits.
Checks: invalid inputs block submit with inline errors; double-click cannot submit twice.
```

**Gemini** (goal-first, short grouped bullets):
```markdown
Goal: Build a responsive login page with modular validation.
- UI: email, password (show/hide toggle), Remember me, Submit, Forgot password and Create account links.
- Validation & states: inline errors for empty/invalid email/short password (keep typed values), loading state preventing double submits, invalid-credentials message.
- Accessibility: proper labels, tab order, Enter-key submit.
Output: Clean component code plus a separate validation helper.
```

## Proof that prompt structure & model tailoring matter

Two peer-reviewed/arXiv studies plus the official guides from Anthropic, OpenAI, and Google back this up:

- **Sclar et al. (ICLR 2024)** — [*Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design*](https://arxiv.org/abs/2310.11324): Changing prompt formatting alone (spacing, separators, layout) swung accuracy by up to **76 points** on LLaMA-2-13B. Different models also correlated poorly on which format performed best.
- **He et al. (2024)** — [*Does Prompt Formatting Have Any Impact on LLM Performance?*](https://arxiv.org/abs/2411.10541): Testing identical content across plain text, Markdown, JSON, and YAML caused up to **40% variance** on GPT-3.5-turbo, with no single format winning across every model and task.
- **Official model-lab guides recommend different structures:**
  - [Anthropic — Use XML tags for Claude](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags)
  - [OpenAI — Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
  - [Google — Gemini Prompt Design Strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies)

## Live proof

Replace the placeholders below with your own side-by-side test results and screenshots.

| Test prompt | Model | Output quality (raw vs `/enc`) | Follow-up fixes needed |
|---|---|---|---|
| `build a login page` | _add model_ | _raw vs `/enc` notes_ | _e.g. 3 turns → 1 turn_ |
| `build an ecommerce cart` | _add model_ | _raw vs `/enc` notes_ | _e.g. 4 turns → 1 turn_ |

| Without `/enc` | With `/enc` |
|---|---|
| ![Before](assets/before.png) | ![After](assets/after.png) |

## Install

Clone this repo into your AI agent's skills folder.

### Antigravity
```bash
git clone https://github.com/varshith9993/enhance.git "$HOME/.gemini/config/skills/enhance"
```

### Claude Code
```bash
git clone https://github.com/varshith9993/enhance.git "$HOME/.claude/skills/enhance"
```

### Cursor, Codex, OpenCode, Gemini CLI, others
Copy `SKILL.md` into your tool's global or project skills/instructions folder. (`profiles/model-profiles.md` is optional—it's just extended docs for customizing styles.)

## Repo layout

```text
enhance/
├── SKILL.md                    # Core /enc and /enhance instructions (self-contained)
├── profiles/
│   └── model-profiles.md       # Extended model profile reference
├── assets/                     # Drop live proof screenshots here (before.png, after.png)
├── README.md
├── .gitignore
└── LICENSE
```

## License

MIT
