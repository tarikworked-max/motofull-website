"use client";

import { useEffect } from "react";
import { company } from "@/lib/company";

const KEYS = ["gclid", "gbraid", "wbraid"];
let click: Record<string, string> = {};

/**
 * Google reklamının tıklama kimliğini, ziyaretçi "ücretsiz dene" bağlantısına
 * basarsa kayıt sayfasının adresine ekler. Sitede çerez veya depolama
 * KULLANILMAZ: değer yalnız bellektedir, sekme kapanınca yok olur. Kayıt
 * sayfası da onu ancak ziyaretçi orada izin verirse kullanır.
 */
export function AdClickHandoff() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    for (const k of KEYS) {
      const v = q.get(k);
      if (v && /^[\w-]{1,200}$/.test(v)) click = { ...click, [k]: v };
    }
    const on = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !a.href.startsWith(`${company.panelUrl}/demo-kayit`)) return;
      const u = new URL(a.href);
      for (const [k, v] of Object.entries(click)) u.searchParams.set(k, v);
      a.href = u.toString();
    };
    document.addEventListener("click", on, true);
    document.addEventListener("auxclick", on, true);
    return () => {
      document.removeEventListener("click", on, true);
      document.removeEventListener("auxclick", on, true);
    };
  }, []);
  return null;
}
