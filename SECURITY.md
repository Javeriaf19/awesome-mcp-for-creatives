# Security Policy

## Reporting a Vulnerability

If you discover a security issue in `yuzu-doctor`, a starter stack config, or a listed MCP server (such as a secret-detection bypass, malicious package reference, or prompt-injection vulnerability), please do **not** open a public issue.

Email **javeriafarhan19@gmail.com** with subject `Yuzu OS Security Report` and include:

- Affected file or MCP server entry
- Steps to reproduce the issue
- Suggested remediation (if known)

Reports are acknowledged within 48 hours.

## Agentic Security Principles

Yuzu OS follows the **OWASP Agentic Security Initiative (ASI01-ASI10)** guidelines:

1. **Zero Hardcoded Secrets:** Never commit API keys, OAuth tokens, or `.env` files to any stack config.
2. **Break the Lethal Trifecta:** Never combine private client data + untrusted external input + unapproved external writes in one autonomous loop.
3. **Human-in-the-Loop (HITL):** Require explicit user confirmation before external emails, social posts, file-sharing changes, or destructive operations.
