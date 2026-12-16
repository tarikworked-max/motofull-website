import { headers } from "next/headers";
import { DEFAULT_LANG, LANG_CODES, htmlLang, isLang, loadDict, localePath, translate, type Lang } from "./i18n";

/** Sayfa meta verisi: çevrilmiş başlık/açıklama + hreflang bağlantıları. */
export async function localizedMetadata(path: "/" | "/driver", title: string, description: string) {
  const h = (await headers()).get("x-mf-lang");
  const lang: Lang = isLang(h) ? h : DEFAULT_LANG;
  const dict = await loadDict(lang);
  const tt = translate(dict, title);
  const dd = translate(dict, description);
  const languages: Record<string, string> = { "x-default": path };
  for (const l of LANG_CODES) languages[htmlLang(l)] = localePath(l, path);
  return {
    title: { absolute: tt },
    description: dd,
    alternates: { canonical: localePath(lang, path), languages },
    openGraph: { title: tt, description: dd, url: localePath(lang, path), locale: htmlLang(lang) },
    twitter: { title: tt, description: dd },
  };
}
