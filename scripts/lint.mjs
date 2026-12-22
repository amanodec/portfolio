import { existsSync, readdirSync, readFileSync } from 'node:fs';

const repoRoot = new URL('../', import.meta.url);
const srcRoot = new URL('../src/', import.meta.url);
const failures = [];

const emDashPatterns = [
  { label: 'em dash character', regex: new RegExp(String.fromCharCode(0x2014)) },
  { label: 'HTML em dash entity', regex: new RegExp(`&${'mdash'};|&#${'8212'};|&#x${'2014'};`, 'i') },
  { label: 'escaped em dash', regex: new RegExp(`\\\\u${'2014'}`, 'i') },
];

const sourceFileExt = /\.(ts|js|mjs|css|html|md)$/;

function checkEmDashes(fileUrl) {
  const content = readFileSync(fileUrl, 'utf8');
  for (const { label, regex } of emDashPatterns) {
    if (regex.test(content)) {
      failures.push(`${fileUrl.pathname}: ${label} is not allowed (use commas, colons, periods, or middots instead)`);
      break;
    }
  }
}

function walk(dirUrl, checkCodeRules = false) {
  if (!existsSync(dirUrl)) return;
  for (const entry of readdirSync(dirUrl, { withFileTypes: true })) {
    const child = new URL(`${entry.name}${entry.isDirectory() ? '/' : ''}`, dirUrl);
    if (entry.isDirectory()) {
      walk(child, checkCodeRules);
    } else if (sourceFileExt.test(entry.name)) {
      checkEmDashes(child);
      if (checkCodeRules && /\.(ts|css)$/.test(entry.name)) {
        const content = readFileSync(child, 'utf8');
        if (/TODO|FIXME/.test(content)) failures.push(`${child.pathname}: unresolved TODO/FIXME`);
        if (/\bconsole\.log\s*\(/.test(content)) failures.push(`${child.pathname}: console.log is not allowed`);
      }
    }
  }
}

walk(srcRoot, true);
walk(new URL('scripts/', repoRoot));
walk(new URL('tests/', repoRoot));
for (const file of ['index.html', 'README.md', 'AGENTS.md']) {
  const fileUrl = new URL(file, repoRoot);
  if (existsSync(fileUrl)) checkEmDashes(fileUrl);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Lint PASS · no unresolved TODO/FIXME markers, console.log calls, or em dashes');
}
