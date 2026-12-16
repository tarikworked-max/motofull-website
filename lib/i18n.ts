/**
 * Site i18n — 21 dil (panel/mobil ile aynı kodlar; 'zt' = Geleneksel Çince).
 *
 * ANAHTAR = İNGİLİZCE METNİN KENDİSİ. Bileşende t("Plans") yazılır;
 * lib/locales/<dil>.json İngilizce → çeviri eşlemesidir. Çeviri yoksa
 * İngilizce gösterilir (sayfa asla boş kalmaz).
 * Modül düzeyindeki veri dizilerinde metin m("...") ile işaretlenir ve
 * render sırasında t(...) ile çevrilir; scripts/i18n-extract.mjs ikisini
 * de toplar. Değişken: {n}, {email}, {year}.
 */

export const LANGS = [
  { code: "en", name: "English" },
  { code: "tr", name: "Türkçe" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "it", name: "Italiano" },
  { code: "fr", name: "Français" },
  { code: "pt", name: "Português" },
  { code: "nl", name: "Nederlands" },
  { code: "pl", name: "Polski" },
  { code: "cs", name: "Čeština" },
  { code: "ro", name: "Română" },
  { code: "hu", name: "Magyar" },
  { code: "el", name: "Ελληνικά" },
  { code: "sv", name: "Svenska" },
  { code: "uk", name: "Українська" },
  { code: "ru", name: "Русский" },
  { code: "ka", name: "ქართული" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "zh", name: "简体中文" },
  { code: "zt", name: "繁體中文" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export const DEFAULT_LANG: Lang = "en";
export const LANG_CODES = LANGS.map((l) => l.code) as readonly Lang[];
export const isLang = (v: unknown): v is Lang => typeof v === "string" && (LANG_CODES as readonly string[]).includes(v);

/** html lang / hreflang değeri. */
export const htmlLang = (l: Lang) => (l === "zt" ? "zh-Hant" : l === "zh" ? "zh-Hans" : l);

/** Çevrilecek metni işaretler (çeviri render anında yapılır). */
export const m = <T extends string>(s: T) => s;

export type Dict = Record<string, string>;
export type Vars = Record<string, string | number>;

export function fmt(s: string, vars?: Vars) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (all, k) => (k in vars ? String(vars[k]) : all));
}

export function translate(dict: Dict, s: string, vars?: Vars) {
  return fmt(dict[s] || s, vars);
}

/** Dile göre yol: İngilizce öneksiz, diğerleri /de/driver gibi. */
export function localePath(lang: Lang, path: string) {
  if (lang === DEFAULT_LANG) return path;
  if (path === "/" ) return `/${lang}`;
  if (path.startsWith("/?") || path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** Çevrilmiş (dil önekli) sayfalar. Yasal sayfalar TR/EN asıllarıyla kalır. */
export const LOCALIZED_PATHS = ["/", "/driver"];

export async function loadDict(lang: Lang): Promise<Dict> {
  if (lang === DEFAULT_LANG) return {};
  try {
    const base = (await import(`./locales/${lang}.json`)).default as Dict;
    /* Elle yazılmış metinler (mağaza rozetleri, düzeltmeler) makine çevirisini ezer. */
    const manual = ((await import("./locales/manual.json")).default as Record<string, Dict>)[lang] || {};
    return { ...base, ...manual };
  } catch {
    return {};
  }
}

