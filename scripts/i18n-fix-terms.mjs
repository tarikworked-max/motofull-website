// Yanlış "workshop = seminer" çevirilerini atölye/servis anlamına düzeltir.
import fs from 'node:fs';
const R = {
  zh: [[/研讨会/g, '维修店']],
  zt: [[/研討會/g, '維修廠']],
  ja: [[/ワークショップ/g, '整備工場']],
  ko: [[/워크숍을/g, '정비소를'], [/워크숍은/g, '정비소는'], [/워크숍이/g, '정비소가'], [/워크숍과/g, '정비소와'], [/워크숍으로/g, '정비소로'], [/워크숍/g, '정비소']],
  ru: [[/своем семинаре/g, 'своей мастерской'], [/многопользовательских семинаров/g, 'многопользовательских мастерских'], [/У каждого семинара/g, 'У каждой мастерской'], [/Записи семинаров/g, 'Записи мастерских'], [/помогают семинарам/g, 'помогают мастерским'], [/семинар/g, 'мастерск']],
  uk: [[/з семінарів/g, 'з майстерень'], [/допомагають семінарам/g, 'допомагають майстерням']],
  de: [[/Mehrbenutzer-Workshops/g, 'Werkstätten mit mehreren Nutzern'], [/Beispiel-Workshop-Daten/g, 'Beispieldaten einer Werkstatt'], [/Ihrem Workshop/g, 'Ihrer Werkstatt'], [/Seiten Workshops/g, 'Seiten Werkstätten'], [/Workshopname/g, 'Name der Werkstatt'], [/Workshop-Panel/g, 'Werkstatt-Panel'], [/Workshop-/g, 'Werkstatt-'], [/Workshops/g, 'Werkstätten'], [/Workshop/g, 'Werkstatt']],
  el: [[/εργαστηρίων/g, 'συνεργείων'], [/εργαστηρίου/g, 'συνεργείου'], [/εργαστήρια/g, 'συνεργεία'], [/εργαστήριο/g, 'συνεργείο'], [/Εργαστήρια/g, 'Συνεργεία'], [/Εργαστήριο/g, 'Συνεργείο']],
};
for (const [l, rules] of Object.entries(R)) {
  const p = `lib/locales/${l}.json`; const d = JSON.parse(fs.readFileSync(p, 'utf8')); let n = 0;
  for (const k in d) { let v = d[k]; for (const [a, b] of rules) v = v.replace(a, b); if (v !== d[k]) { n++; d[k] = v; } }
  fs.writeFileSync(p, JSON.stringify(d, null, 1)); console.log(l, n);
}
