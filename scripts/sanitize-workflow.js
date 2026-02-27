#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function usage() {
  console.log('Usage: node scripts/sanitize-workflow.js <input.json> <output.json>');
  process.exit(1);
}

const inputPath = process.argv[2];
const outputPath = process.argv[3];
if (!inputPath || !outputPath) usage();

const SECRET_PATTERNS = [
  /sk-[A-Za-z0-9_-]{20,}/g,
  /AIza[0-9A-Za-z-_]{20,}/g,
  /ghp_[A-Za-z0-9]{20,}/g,
  /mongodb\+srv:\/\/[^\s"']+:[^\s"']+@/gi,
  /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/g
];

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function sanitize(workflow) {
  const out = deepClone(workflow);

  delete out.id;
  delete out.versionId;
  delete out.meta;
  delete out.tags;
  out.active = false;
  out.pinData = {};

  if (Array.isArray(out.nodes)) {
    out.nodes = out.nodes.map((node) => {
      const n = { ...node };
      delete n.credentials;
      delete n.webhookId;
      delete n.notesInFlow;
      if (typeof n.notes === 'string' && n.notes.length > 0) {
        n.notes = n.notes.replace(/sk-[A-Za-z0-9_-]{20,}/g, '[REDACTED]');
      }
      return n;
    });
  }

  return out;
}

function assertNoSecrets(jsonText) {
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(jsonText)) {
      throw new Error(`Potential secret detected by pattern: ${pattern}`);
    }
  }
}

function main() {
  const raw = fs.readFileSync(inputPath, 'utf8');
  const workflow = JSON.parse(raw);
  const cleaned = sanitize(workflow);
  const outText = JSON.stringify(cleaned, null, 2);

  assertNoSecrets(outText);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, outText);
  console.log(`Sanitized workflow written to ${outputPath}`);
}

main();
