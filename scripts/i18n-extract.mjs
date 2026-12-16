// t("..") / m("..") içindeki İngilizce metinleri toplar → lib/locales/_keys.json
import fs from 'node:fs';
import path from 'node:path';
const roots = ['components', 'lib', 'app'];
const files = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'locales') walk(p); } else if (/\.(tsx?|mjs)$/.test(f)) files.push(p); } };
roots.forEach(walk);
const keys = new Set();
const re = /\b[tm]\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/g;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  let mm; while ((mm = re.exec(s))) { const raw = mm[1] ?? mm[2]; keys.add(raw.replace(/\\(["'\\])/g, '$1')); }
}
const list = [...keys].filter((k) => /[A-Za-z]/.test(k)).sort();
fs.writeFileSync('lib/locales/_keys.json', JSON.stringify(list, null, 1));
console.log(list.length, 'keys');
