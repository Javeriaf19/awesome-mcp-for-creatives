#!/usr/bin/env node
/**
 * yuzu-doctor — Zero-dependency MCP config auditor for creative studios & solo founders.
 *
 * Audits any MCP JSON config (Claude Desktop, Cursor, Antigravity, or Yuzu OS /stacks/*.json) for:
 *   1. Rule of 5-6 token bloat (excessive servers degrading tool accuracy & burning context)
 *   2. Hardcoded API key / secret leaks inside JSON env blocks or command args
 *   3. High-impact external-write servers lacking Human-in-the-Loop (HITL) guardrails
 *   4. Missing command definitions or broken JSON structure
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SECRET_PATTERNS = [
  { name: 'OpenAI / Anthropic API Key', regex: /\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{20,}\b/ },
  { name: 'Stripe Live Secret Key', regex: /\bsk_live_[A-Za-z0-9]{16,}\b/ },
  { name: 'GitHub Personal Access Token', regex: /\b(?:ghp|gho|ghu|ghs)_[A-Za-z0-9]{20,}\b/ },
  { name: 'GitHub Fine-Grained Token', regex: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: 'Google API Key', regex: /\bAIza[0-9A-Za-z_-]{30,}\b/ },
  { name: 'AWS Access Key ID', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Slack Bot/User Token', regex: /\bxox[baprs]-[A-Za-z0-9-]{15,}\b/ },
  { name: 'Notion Integration Secret', regex: /\b(?:secret_|ntn_)[A-Za-z0-9]{20,}\b/ },
  { name: 'Figma Personal Token', regex: /\bfigd_[A-Za-z0-9_-]{20,}\b/ }
];

const PLACEHOLDER_RE = /^(?:YOUR_[A-Z0-9_]+|<[^>]+>|\$\{?[A-Z0-9_]+\}?|REPLACE_ME|changeme|example)$/i;

const WRITE_RISK_KEYWORDS = [
  'gmail',
  'mail',
  'email',
  'slack',
  'stripe',
  'zapier',
  'github',
  'gdrive',
  'drive',
  'notion',
  'airtable',
  'cloudflare',
  'filesystem',
  'shell',
  'bash',
  'terminal'
];

/**
 * Inspect a parsed MCP configuration object and return a structured audit report.
 * @param {unknown} config
 * @param {{ filePath?: string }} [options]
 */
export function auditMcpConfig(config, options = {}) {
  const findings = [];
  const filePath = options.filePath || '<inline>';

  if (!config || typeof config !== 'object' || Array.isArray(config)) {
    return {
      filePath,
      verdict: 'BLOCK',
      serverCount: 0,
      estimatedToolTokens: 0,
      writeCapableServers: [],
      findings: [
        {
          severity: 'CRITICAL',
          code: 'INVALID_ROOT',
          message: 'MCP configuration root must be a JSON object.'
        }
      ]
    };
  }

  const serversObj = config.mcpServers;
  if (!serversObj || typeof serversObj !== 'object' || Array.isArray(serversObj)) {
    return {
      filePath,
      verdict: 'BLOCK',
      serverCount: 0,
      estimatedToolTokens: 0,
      writeCapableServers: [],
      findings: [
        {
          severity: 'CRITICAL',
          code: 'MISSING_MCP_SERVERS',
          message: 'Configuration is missing a valid "mcpServers" object.'
        }
      ]
    };
  }

  const serverEntries = Object.entries(serversObj);
  const serverCount = serverEntries.length;
  // Rough median footprint: ~1,200 context tokens per connected MCP server tool schema
  const estimatedToolTokens = serverCount * 1200;

  if (serverCount === 0) {
    findings.push({
      severity: 'WARN',
      code: 'EMPTY_STACK',
      message: 'No MCP servers configured. Pick a starter config from /stacks/.'
    });
  } else if (serverCount > 10) {
    findings.push({
      severity: 'HIGH',
      code: 'SEVERE_TOKEN_BLOAT',
      message: `${serverCount} servers connected (~${estimatedToolTokens.toLocaleString()} tokens/turn). Trim to 5-6 servers max to prevent tool-selection drift.`
    });
  } else if (serverCount > 6) {
    findings.push({
      severity: 'WARN',
      code: 'RULE_OF_5_6_EXCEEDED',
      message: `${serverCount} servers connected (~${estimatedToolTokens.toLocaleString()} tokens/turn). Yuzu OS recommends 5-6 servers max per workspace.`
    });
  }

  const writeCapableServers = [];

  for (const [serverName, def] of serverEntries) {
    if (!def || typeof def !== 'object' || Array.isArray(def)) {
      findings.push({
        severity: 'CRITICAL',
        code: 'INVALID_SERVER_DEF',
        server: serverName,
        message: `Server "${serverName}" definition must be an object.`
      });
      continue;
    }

    const hasCommand = typeof def.command === 'string' && def.command.trim().length > 0;
    const hasUrl = typeof def.url === 'string' && def.url.trim().length > 0;
    if (!hasCommand && !hasUrl) {
      findings.push({
        severity: 'HIGH',
        code: 'MISSING_TRANSPORT',
        server: serverName,
        message: `Server "${serverName}" must define either a "command" (STDIO) or "url" (HTTP/SSE).`
      });
    }

    // Check env values & args for hardcoded real secrets
    const valuesToScan = [];
    if (def.env && typeof def.env === 'object') {
      for (const [k, v] of Object.entries(def.env)) {
        if (typeof v === 'string') {
          valuesToScan.push({ field: `env.${k}`, value: v.trim() });
        }
      }
    }
    if (Array.isArray(def.args)) {
      def.args.forEach((arg, idx) => {
        if (typeof arg === 'string') {
          valuesToScan.push({ field: `args[${idx}]`, value: arg.trim() });
        }
      });
    }

    for (const item of valuesToScan) {
      if (!item.value || PLACEHOLDER_RE.test(item.value)) {
        continue;
      }
      for (const pat of SECRET_PATTERNS) {
        if (pat.regex.test(item.value)) {
          findings.push({
            severity: 'CRITICAL',
            code: 'HARDCODED_SECRET',
            server: serverName,
            message: `Potential ${pat.name} hardcoded in "${serverName}.${item.field}". Move secrets to environment variables and never commit raw keys.`
          });
        }
      }
    }

    // Detect external write-capable servers (Lethal Trifecta check)
    const haystack = `${serverName} ${def.command || ''} ${(def.args || []).join(' ')}`.toLowerCase();
    const isWriteRisk = WRITE_RISK_KEYWORDS.some((kw) => haystack.includes(kw));
    if (isWriteRisk) {
      writeCapableServers.push(serverName);
    }
  }

  if (writeCapableServers.length > 0) {
    findings.push({
      severity: 'INFO',
      code: 'HITL_GUARDRAIL_REMINDER',
      message: `Write-capable servers detected (${writeCapableServers.join(', ')}). Pair with skills/solo-agency-hitl-ops/SKILL.md so external sends, deletes, and shares require explicit human approval.`
    });
  }

  const hasCritical = findings.some((f) => f.severity === 'CRITICAL');
  const hasHighOrWarn = findings.some((f) => f.severity === 'HIGH' || f.severity === 'WARN');
  const verdict = hasCritical ? 'BLOCK' : hasHighOrWarn ? 'WARN' : 'PASS';

  return {
    filePath,
    verdict,
    serverCount,
    estimatedToolTokens,
    writeCapableServers,
    findings
  };
}

/**
 * Audit a JSON file from disk.
 * @param {string} targetPath
 */
export function auditMcpFile(targetPath) {
  const resolved = path.resolve(targetPath);
  if (!fs.existsSync(resolved)) {
    return {
      filePath: resolved,
      verdict: 'BLOCK',
      serverCount: 0,
      estimatedToolTokens: 0,
      writeCapableServers: [],
      findings: [
        {
          severity: 'CRITICAL',
          code: 'FILE_NOT_FOUND',
          message: `Config file not found: ${resolved}`
        }
      ]
    };
  }

  let parsed;
  try {
    const raw = fs.readFileSync(resolved, 'utf8');
    parsed = JSON.parse(raw);
  } catch (err) {
    return {
      filePath: resolved,
      verdict: 'BLOCK',
      serverCount: 0,
      estimatedToolTokens: 0,
      writeCapableServers: [],
      findings: [
        {
          severity: 'CRITICAL',
          code: 'INVALID_JSON',
          message: `Failed to parse JSON: ${err.message}`
        }
      ]
    };
  }

  return auditMcpConfig(parsed, { filePath: resolved });
}

function formatReport(report) {
  const lines = [];
  lines.push(`Yuzu Doctor Audit :: ${report.filePath}`);
  lines.push(`Verdict: ${report.verdict} | Servers: ${report.serverCount} (~${report.estimatedToolTokens} est. tokens/turn)`);
  if (report.findings.length === 0) {
    lines.push('  [OK] Clean MCP stack. No bloat, no secret leaks, valid transport definitions.');
  } else {
    for (const f of report.findings) {
      lines.push(`  [${f.severity}] (${f.code}) ${f.message}`);
    }
  }
  return lines.join('\n');
}

function printUsage() {
  console.log(
    [
      'Usage: node bin/yuzu-doctor.mjs <config-or-dir> [--json]',
      '',
      'Examples:',
      '  node bin/yuzu-doctor.mjs stacks/solo-founder-agency.json',
      '  node bin/yuzu-doctor.mjs stacks/ --json'
    ].join('\n')
  );
}

function runCli(argv) {
  const args = argv.slice(2);
  const jsonMode = args.includes('--json');
  const targets = args.filter((a) => !a.startsWith('--'));

  if (targets.length === 0 || args.includes('--help') || args.includes('-h')) {
    printUsage();
    process.exit(targets.length === 0 ? 1 : 0);
  }

  const files = [];
  for (const t of targets) {
    const resolved = path.resolve(t);
    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      const entries = fs
        .readdirSync(resolved)
        .filter((name) => name.endsWith('.json'))
        .sort();
      for (const name of entries) {
        files.push(path.join(resolved, name));
      }
    } else {
      files.push(t);
    }
  }

  const reports = files.map((f) => auditMcpFile(f));

  if (jsonMode) {
    console.log(JSON.stringify(reports.length === 1 ? reports[0] : reports, null, 2));
  } else {
    console.log(reports.map(formatReport).join('\n\n'));
  }

  const blocked = reports.some((r) => r.verdict === 'BLOCK');
  process.exit(blocked ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli(process.argv);
}
