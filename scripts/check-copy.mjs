import fs from 'node:fs';
import path from 'node:path';

const GUIDES_DIR = path.resolve('src/content/guides');

const ABBREV = new Set([
  'Lv', 'Ex', 'Avg', 'Abv', 'Bel', 'Res', 'Rec', 'Att', 'Def', 'Env',
  'Sp', 'Elem', 'Deod', 'Ant', 'Mod', 'Vers', 'Stg', 'vs', 'etc',
  'Jr', 'Sr', 'Mr', 'Ms', 'Dr', 'St', 'No', 'Ref', 'Max', 'Min', 'e', 'i',
]);

const KEEP_CAMEL = new Set([
  'SnS', 'SnSs', 'BuJaBu', 'BuJaBuJaBu', 'TrueShot', 'MonHun', 'GitHub',
  'YouTube', 'weaponRaw', 'FastCharge', 'SwitchForge', 'iOS', 'macOS',
  'PlayStation', 'JavaScript', 'TypeScript', 'lolValor', 'eShop', 'McDonald',
  'MHGU', 'MHXX', 'MHW', 'Wyvernsfire', 'PowerCoat', 'CritDraw', 'CritBoost',
  'CritEye', 'QuickSheathe', 'PowerShot', 'SuperNova', 'GuardPoint',
]);

function walkMd(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMd(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

const files = walkMd(GUIDES_DIR);
const issues = [];

for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  const raw = fs.readFileSync(file, 'utf8');
  const parts = raw.split('---');
  const body = parts.length >= 3 ? parts.slice(2).join('---') : raw;
  const lines = body.split('\n');

  lines.forEach((line, i) => {
    const clean = line.replace(/https?:\/\/\S+|`[^`]+`/g, '');

    // 1. Google Doc edit-access leftover
    if (/request edit access|Awesomeosity#2516/i.test(clean)) {
      issues.push(`${rel}:L${i + 1} [gdoc-disclaimer] ${clean.trim().slice(0, 80)}`);
    }

    // 2. Odd bold markers
    const boldCount = (line.match(/\*\*/g) || []).length;
    if (boldCount % 2 !== 0) {
      issues.push(`${rel}:L${i + 1} [odd-bold] ${line.trim().slice(0, 80)}`);
    }

    // 3. EN-only missing space after . ! ? or , ; and [a-z][A-Z] joins
    if (rel.startsWith('src/content/guides/en/')) {
      for (const m of clean.matchAll(/\b([A-Za-z]{2,})([.!?])([A-Z][a-zA-Z]+)\b/g)) {
        if (!ABBREV.has(m[1])) {
          issues.push(`${rel}:L${i + 1} [punct-join] "${m[0]}"`);
        }
      }
      for (const m of clean.matchAll(/\b([A-Za-z]*[a-z][A-Z][A-Za-z]+)\b/g)) {
        const tok = m[1];
        if (!KEEP_CAMEL.has(tok) && !/^[A-Z]{2,}s$/.test(tok)) {
          issues.push(`${rel}:L${i + 1} [camel-join] "${tok}"`);
        }
      }
    }
  });
}

if (issues.length > 0) {
  console.error(`Copy check found ${issues.length} issue(s):`);
  for (const item of issues.slice(0, 40)) {
    console.error(`  - ${item}`);
  }
  if (issues.length > 40) {
    console.error(`  ... and ${issues.length - 40} more`);
  }
  process.exit(1);
}

console.log(`Copy check passed across ${files.length} guide files (0 issues).`);
