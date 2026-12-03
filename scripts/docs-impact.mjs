import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith('--')) continue;
    const name = argv[i].slice(2);
    const value = argv[i + 1];
    if (value === undefined || value.startsWith('--')) {
      args[name] = true;
    } else {
      args[name] = value;
      i += 1;
    }
  }
  return args;
}

function readChangedFiles(file) {
  return fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^\.\//, ''))
    .filter(Boolean);
}

function* markdownFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules') yield* markdownFiles(full);
    } else if (/\.mdx?$/.test(entry.name)) {
      yield full;
    }
  }
}

function frontMatter(text) {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== '---') return [];
  const end = lines.indexOf('---', 1);
  return end === -1 ? [] : lines.slice(1, end);
}

function unquote(value) {
  return value.replace(/^['"]|['"]$/g, '').trim();
}

function parseDependsOn(lines) {
  const start = lines.findIndex((line) => /^depends_on\s*:/.test(line));
  if (start === -1) return [];

  const rest = lines[start].replace(/^depends_on\s*:/, '').trim();
  if (rest.startsWith('[')) {
    return rest.slice(1, -1).split(',').map(unquote).filter(Boolean);
  }

  const values = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    const match = lines[i].match(/^\s*-\s+(.+)$/);
    if (!match) break;
    values.push(unquote(match[1]));
  }
  return values;
}

function readPages(docsRoot) {
  const pages = [];
  for (const file of markdownFiles(docsRoot)) {
    const lines = frontMatter(fs.readFileSync(file, 'utf8'));
    const dependsOn = parseDependsOn(lines);
    if (dependsOn.length === 0) continue;

    const titleLine = lines.find((line) => /^title\s*:/.test(line)) || '';
    const title = unquote(titleLine.replace(/^title\s*:/, '')) || path.basename(file);
    pages.push({
      file: path.relative(docsRoot, file).split(path.sep).join('/'),
      title,
      dependsOn,
    });
  }
  return pages;
}

const args = parseArgs(process.argv.slice(2));
if (!args['changed-files'] || !args.docs) {
  console.error('Usage: node scripts/docs-impact.mjs --changed-files <file> --docs <dir> [--json <file>]');
  process.exit(1);
}

const changedFiles = readChangedFiles(args['changed-files']);
const pages = readPages(path.resolve(args.docs));
const affected = [];

for (const page of pages) {
  const reasons = changedFiles.filter((file) => page.dependsOn.includes(file));
  if (reasons.length > 0) {
    affected.push({ file: page.file, title: page.title, reasons });
  }
}

const result = { changedFiles, pages: affected, count: affected.length };

if (args.json) fs.writeFileSync(args.json, `${JSON.stringify(result, null, 2)}\n`);
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `count=${result.count}\n`);
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `pages=${JSON.stringify(affected)}\n`);
}

if (result.count === 0) {
  console.log('No documentation page depends on the changed files.');
} else {
  console.log(`${result.count} documentation page${result.count === 1 ? '' : 's'} affected.`);
  for (const page of affected) {
    console.log(`- ${page.file} (${page.reasons.join(', ')})`);
  }
}
