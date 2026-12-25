import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { auditMcpConfig, auditMcpFile } from '../bin/yuzu-doctor.mjs';

test('passes a lean 3-server creative stack with placeholder env vars', () => {
  const report = auditMcpConfig({
    mcpServers: {
      figma: {
        command: 'npx',
        args: ['-y', 'figma-developer-mcp'],
        env: { FIGMA_API_KEY: 'YOUR_FIGMA_PERSONAL_ACCESS_TOKEN' }
      },
      filesystem: {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-filesystem', '/workspace']
      },
      exa: {
        command: 'npx',
        args: ['-y', 'exa-mcp-server'],
        env: { EXA_API_KEY: '${EXA_API_KEY}' }
      }
    }
  });

  assert.equal(report.verdict, 'PASS');
  assert.equal(report.serverCount, 3);
  assert.equal(report.findings.some((f) => f.code === 'HARDCODED_SECRET'), false);
});

test('warns when Rule of 5-6 is exceeded and flags severe bloat above 10 servers', () => {
  const sevenServers = {};
  for (let i = 1; i <= 7; i++) {
    sevenServers[`tool_${i}`] = { command: 'npx', args: [`pkg-${i}`] };
  }
  const warnReport = auditMcpConfig({ mcpServers: sevenServers });
  assert.equal(warnReport.verdict, 'WARN');
  assert.ok(warnReport.findings.some((f) => f.code === 'RULE_OF_5_6_EXCEEDED'));

  const elevenServers = { ...sevenServers };
  for (let i = 8; i <= 11; i++) {
    elevenServers[`tool_${i}`] = { command: 'npx', args: [`pkg-${i}`] };
  }
  const highReport = auditMcpConfig({ mcpServers: elevenServers });
  assert.equal(highReport.verdict, 'WARN');
  assert.ok(highReport.findings.some((f) => f.code === 'SEVERE_TOKEN_BLOAT'));
});

test('blocks configs containing hardcoded API keys', () => {
  const fakeKey = 'sk-' + '1234567890abcdefghij1234567890';
  const report = auditMcpConfig({
    mcpServers: {
      openai: {
        command: 'npx',
        args: ['-y', 'example-mcp'],
        env: { OPENAI_API_KEY: fakeKey }
      }
    }
  });

  assert.equal(report.verdict, 'BLOCK');
  assert.ok(report.findings.some((f) => f.code === 'HARDCODED_SECRET'));
});

test('blocks missing mcpServers root or missing transport', () => {
  const badRoot = auditMcpConfig({ servers: {} });
  assert.equal(badRoot.verdict, 'BLOCK');
  assert.ok(badRoot.findings.some((f) => f.code === 'MISSING_MCP_SERVERS'));

  const badTransport = auditMcpConfig({
    mcpServers: { broken: { args: ['foo'] } }
  });
  assert.equal(badTransport.verdict, 'WARN');
  assert.ok(badTransport.findings.some((f) => f.code === 'MISSING_TRANSPORT'));
});

test('all shipped /stacks/*.json files pass yuzu-doctor without BLOCK', () => {
  const stackFiles = [
    'brand-designer.json',
    'video-editor.json',
    '3d-creative-tech.json',
    'solo-founder-agency.json'
  ];

  for (const name of stackFiles) {
    const filePath = path.resolve('stacks', name);
    const report = auditMcpFile(filePath);
    assert.equal(report.verdict, 'PASS', `Expected PASS for ${name}, got ${report.verdict}`);
  }
});
