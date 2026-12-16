// Eksik çevirileri Google ücretsiz ucuyla TEK TEK doldurur (toplu istek satır kaydırıyor).
// Kullanım: node scripts/i18n-translate.mjs [dil ...]
import fs from 'node:fs';
const ALL = ['tr','de','es','it','fr','pt','nl','pl','cs','ro','hu','el','sv','uk','ru','ka','ja','ko','zh','zt'];
const G = { zh: 'zh-CN', zt: 'zh-TW' };
const PH = { n: '9137', email: '9138', year: '9139' };
const keys = JSON.parse(fs.readFileSync('lib/locales/_keys.json', 'utf8'));
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* Kaynağı çeviriden ÖNCE netleştir: 'bike' → bisiklet, 'rider' → binici (at),
   'job' → iş ilanı gibi hatalar burada önlenir. Görünen İngilizce değişmez. */
const GLOSSARY = [
  [/\bbikes\b/g, 'motorcycles'], [/\bBikes\b/g, 'Motorcycles'], [/\bbike\b/g, 'motorcycle'], [/\bBike\b/g, 'Motorcycle'],
  [/\briders\b/g, 'motorcyclists'], [/\bRiders\b/g, 'Motorcyclists'], [/\brider\b/g, 'motorcyclist'], [/\bRider\b/g, 'Motorcyclist'],
  [/\bjobs\b/g, 'work orders'], [/\bJobs\b/g, 'Work orders'], [/\bjob\b/g, 'work order'], [/\bJob\b/g, 'Work order'],
  [/\bunpaid\b/g, 'not yet paid'],
  // Belirsiz kelimeler: 'plate' → tabak/disk, 'quote' → alıntı, 'withdrawal' → para çekme olarak çevriliyordu.
  [/\bplate\b/g, 'licence plate'], [/\bPlate\b/g, 'Licence plate'],
  [/\bquotes\b/g, 'price quotes'], [/\bQuotes\b/g, 'Price quotes'], [/\bquote\b/g, 'price quote'],
  [/\bwithdrawal\b/g, 'right of withdrawal'],
  // 'workshop' birçok dilde seminer/eğitim olarak çevriliyordu.
  [/\bworkshops\b/g, 'repair shops'], [/\bWorkshops\b/g, 'Repair shops'], [/\bworkshop\b/g, 'repair shop'], [/\bWorkshop\b/g, 'Repair shop'],
  [/\b[Ww]orkshop’s\b/g, 'repair shop’s'],
  [/^Ride a motorcycle\? <b>Get it free\.<\/b>$/, 'Do you ride a motorcycle? <b>The app is free.</b>'],
];
// Ürün adı çevrilmesin ("Driver" → sürücü/驱动程序 oluyordu): sayıya çevirip geri koy.
const BRAND = [['MotoFull Driver', '9140']];
async function tr(text, tl) {
  let q = text; for (const [a, b] of GLOSSARY) q = q.replace(a, b); for (const [k, v] of Object.entries(PH)) q = q.replaceAll(`{${k}}`, v);
  for (const [b, v] of BRAND) q = q.replaceAll(b, v);
  for (let a = 0; a < 5; a++) {
    try {
      const r = await fetch(`https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${G[tl] || tl}&q=${encodeURIComponent(q)}`);
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      let out = Array.isArray(j) ? (Array.isArray(j[0]) ? j[0][0] : j[0]) : null;
      if (typeof out !== 'string' || !out.trim()) throw new Error('empty');
      for (const [k, v] of Object.entries(PH)) {
        if (text.includes(`{${k}}`)) { if (!out.includes(v)) return null; out = out.replaceAll(v, `{${k}}`); }
      }
      for (const [b, v] of BRAND) { if (text.includes(b)) { if (!out.includes(v)) return null; out = out.replaceAll(v, b); } }
      return out;
    } catch { await sleep(800 * (a + 1)); }
  }
  return null;
}

for (const l of langs) {
  const file = `lib/locales/${l}.json`;
  const dict = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const todo = keys.filter((k) => !dict[k]);
  let fail = 0;
  for (let i = 0; i < todo.length; i += 6) {
    const chunk = todo.slice(i, i + 6);
    const res = await Promise.all(chunk.map((k) => tr(k, l)));
    chunk.forEach((k, j) => { if (res[j]) dict[k] = res[j]; else fail++; });
  }
  const sorted = Object.fromEntries(keys.filter((k) => dict[k]).map((k) => [k, dict[k]]));
  fs.writeFileSync(file, JSON.stringify(sorted, null, 1));
  console.log(l, Object.keys(sorted).length, '/', keys.length, 'fail', fail);
}
