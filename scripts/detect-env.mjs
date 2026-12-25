#!/usr/bin/env node
// Optional zero-dependency CLI/SDK helper to detect the active AI host or provider.
// Note: Inside chat/IDE sessions, SKILL.md self-detects from system context at 0 token/tool cost.

import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const env = process.env;
const home = homedir();

function detectHost() {
  if (env.ANTIGRAVITY_CLI || env.ANTIGRAVITY_SESSION || env.AGY_ACCOUNT) return "Antigravity";
  if (env.CLAUDECODE || env.CLAUDE_CODE_ENTRYPOINT) return "Claude Code";
  if (env.CURSOR_TRACE_ID || env.CURSOR_SESSION_ID) return "Cursor";
  if (env.CODEX_SANDBOX || env.CODEX_SKILLS_PATH || env.OPENAI_CODEX) return "Codex";
  if (env.OPENCODE || env.OPENCODE_CONFIG) return "OpenCode";
  if (env.REPL_ID || env.REPLIT_ENVIRONMENT) return "Replit Agent";
  if (env.ANTHROPIC_API_KEY) return "Claude";
  if (env.GEMINI_API_KEY || env.GOOGLE_GENAI_USE_VERTEXAI) return "Gemini";
  if (env.XAI_API_KEY) return "Grok (xAI)";
  if (env.QODER_CLI || env.QODER_SESSION || env.QODER_HOME) return "Qoder";
  if (env.DASHSCOPE_API_KEY) return "Qwen / Alibaba Coder";
  if (env.OPENAI_API_KEY) return "Codex / GPT";
  if (env.OLLAMA_HOST) return "Local Ollama";

  const probes = [
    [".gemini/config/skills", "Antigravity"],
    [".claude/skills", "Claude Code"],
    [".cursor/skills", "Cursor"],
    [".codex/skills", "Codex"],
    [".config/opencode/skills", "OpenCode"],
    [".qoder/skills", "Qoder"],
  ];
  const installed = probes
    .filter(([rel]) => existsSync(join(home, rel)))
    .map(([, label]) => label);

  return installed.length === 1 ? installed[0] : "Universal";
}

const detected = detectHost();
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ modelProfile: detected }));
} else {
  console.log(detected);
}
