"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { DEFAULT_LANG, localePath, translate, type Dict, type Lang, type Vars } from "@/lib/i18n";

const Ctx = createContext<{ lang: Lang; dict: Dict }>({ lang: DEFAULT_LANG, dict: {} });

export function I18nProvider({ lang, dict, children }: { lang: Lang; dict: Dict; children: ReactNode }) {
  return <Ctx.Provider value={{ lang, dict }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx).lang;
}

/** t(İngilizce metin, değişkenler) — çeviri yoksa İngilizce döner. */
export function useT() {
  const { dict } = useContext(Ctx);
  return useCallback((s: string, vars?: Vars) => translate(dict, s, vars), [dict]);
}

/** Dil önekli bağlantı: lp("/driver") → "/de/driver". */
export function useLocalePath() {
  const lang = useLang();
  return useCallback((p: string) => localePath(lang, p), [lang]);
}

/**
 * Başlık vurgusu çeviriyle birlikte taşınır: "One subscription. <b>Everything included.</b>"
 * Cümle bölünmeden çevrilir (parça parça çeviri dilbilgisini bozuyordu).
 * <b> → turuncu gradyan, <br> → satır sonu.
 */
export function rich(s: string, accent = "text-gradient"): ReactNode {
  const out: ReactNode[] = [];
  const re = /<b>(.*?)<\/b>|<br\s*\/?>/gi;
  let last = 0; let mm: RegExpExecArray | null; let i = 0;
  while ((mm = re.exec(s))) {
    if (mm.index > last) out.push(s.slice(last, mm.index));
    out.push(mm[1] !== undefined ? <span key={i++} className={accent}>{mm[1]}</span> : <br key={i++} />);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}
