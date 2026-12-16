// Çeviri denetimi: yer tutucu, <b>/<br> etiketleri, marka adı, çevrilmemiş metin, bilinen hatalı kelimeler.
import fs from 'node:fs';
const keys = JSON.parse(fs.readFileSync('lib/locales/_keys.json', 'utf8'));
const manual = JSON.parse(fs.readFileSync('lib/locales/manual.json', 'utf8'));
const L = ['tr','de','es','it','fr','pt','nl','pl','cs','ro','hu','el','sv','uk','ru','ka','ja','ko','zh','zt'];
const BAD = /(?<!motor[-]?)(?:fiets|kerékpár|cykel)\b|Fahrrad|bicicleta|bicicletta|vélo|rower|kolo\b|bicicletă|ποδήλατ|велосипед|ველოსიპედ|自転車|자전거|自行车|腳踏車|自行車|bisiklet|Mieter|inquilin|locataire|huurder|najemc|nájemn|chiriaș|bérlő|ενοικιαστ|hyresgäst|орендар|арендатор|მოიჯარ|テナント|테넌트|租户|租戶|Zielfernrohr|kiracı/i;
const KEEP = ['MotoFull', 'WhatsApp', 'PDF', 'OBD', 'QR', 'App Store', 'Google Play', 'KVKK', 'SOS', 'CSV'];
let total = 0;
for (const l of L) {
  const d = { ...JSON.parse(fs.readFileSync(`lib/locales/${l}.json`, 'utf8')), ...(manual[l] || {}) };
  const out = [];
  for (const k of keys) {
    const v = d[k];
    if (!v) { out.push(['MISSING', k]); continue; }
    const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
    if (ph(k) !== ph(v)) out.push(['PLACEHOLDER', k, v]);
    const tags = (s) => [(s.match(/<b>/g) || []).length, (s.match(/<\/b>/g) || []).length, (s.match(/<br\s*\/?>/g) || []).length].join();
    if (tags(k) !== tags(v)) out.push(['TAGS', k, v]);
    for (const w of KEEP) if (k.includes(w) && !v.includes(w)) out.push(['BRAND ' + w, k, v]);
    if (BAD.test(v)) out.push(['WORD', k, v]);
    if (v === k && k.split(' ').length > 2 && !/^[A-Z0-9 /&·.()-]+$/.test(k)) out.push(['SAME', k]);
    if (l !== 'tr' && /[a-z]{4,}/.test(v) && ['ja','ko','zh','zt','ru','uk','el','ka'].includes(l)) {
      const eng = v.replace(/MotoFull|WhatsApp|Google|Analytics|Play|App Store|Excel|iPhone|Android|iOS|Driver|Store|Instagram|Facebook|panel|Pro|Demo|Enterprise|KVKK|ECU|OBD|HTTPS|SLA|CSV|SMS|PDF|QR|SOS|AI/g, '');
      if (/[a-z]{4,}/i.test(eng)) out.push(['LATIN', k, v]);
    }
  }
  total += out.length;
  console.log(`\n== ${l}: ${out.length}`);
  for (const o of out.slice(0, 40)) console.log('  ' + o.map((x) => String(x).slice(0, 90)).join(' | '));
}
console.log('\nTOTAL', total);
