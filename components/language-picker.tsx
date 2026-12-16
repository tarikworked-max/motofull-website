"use client";

import { Check, Globe2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGS } from "@/lib/i18n";
import { useLang, useT } from "./i18n-provider";

/**
 * Dil seçici. /<dil>/<sayfa> adresine gider; middleware tercihi çereze
 * yazar (İngilizce için de: /en/... → öneksiz adrese döner, 'en' kaydedilir).
 */
export function LanguagePicker({ page = "/", block = false }: { page?: "/" | "/driver"; block?: boolean }) {
  const lang = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const go = (code: string) => {
    const suffix = page === "/" ? "" : page;
    window.location.href = `/${code}${suffix}${window.location.hash || ""}`;
  };

  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <div ref={ref} className={`relative ${block ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("Language")}
        className={`flex items-center gap-1.5 rounded-xl border border-white/12 px-3 py-2 text-sm font-semibold text-frost transition hover:border-accent/40 ${block ? "w-full justify-center py-3" : ""}`}
      >
        <Globe2 className="h-4 w-4 text-accent" />
        {block ? current.name : current.code.toUpperCase()}
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t("Language")}
          className={`glass-strong absolute z-[95] mt-2 max-h-[70vh] overflow-y-auto rounded-2xl p-1.5 shadow-2xl ${block ? "inset-x-0 bottom-full mb-2 mt-0" : "right-0 w-52"}`}
        >
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                lang={l.code === "zt" ? "zh-Hant" : l.code}
                onClick={() => go(l.code)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-accent/10 ${l.code === lang ? "font-semibold text-accent" : "text-frost"}`}
              >
                {l.name}
                {l.code === lang && <Check className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
