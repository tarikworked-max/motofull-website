"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { readConsent } from "@/lib/consent";

/**
 * Kendi ziyaret sayacımız: panelin yönetim ekranındaki "site" trafiği buradan gelir.
 *
 * /cookie-policy ve /cerez-politikasi ile AYNI kurallar:
 *   - "Only necessary" denirse hiçbir şey gönderilmez.
 *   - Seçim yapılmadıysa sayılır ama tarayıcıya HİÇBİR ŞEY yazılmaz.
 *   - `mf-sid` yalnız "Accept" sonrasında sessionStorage'a yazılır.
 * Adresteki sorgu gönderilmez (/pay işlem numarası, fbclid vb.); yalnız utm
 * etiketleri kaynak bilgisine çevrilir.
 */
const API = (process.env.NEXT_PUBLIC_API_URL || "https://motofull.onrender.com").replace(/\/+$/, "");

let memoryId = "";
function sessionId(granted: boolean): string {
  try {
    const saved = granted ? window.sessionStorage.getItem("mf-sid") : null;
    if (saved) return saved;
  } catch { /* depolama kapalı */ }
  memoryId = memoryId || Math.random().toString(36).slice(2) + Date.now().toString(36);
  if (granted) {
    try { window.sessionStorage.setItem("mf-sid", memoryId); } catch { /* depolama kapalı */ }
  }
  return memoryId;
}

/** Reklam etiketi varsa "utm:kaynak/ortam/kampanya", yoksa gelen sitenin adresi (sorgusuz). */
function source(): string {
  const q = new URLSearchParams(window.location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign"].map((k) => (q.get(k) || "").replace(/[^\w.\- ]/g, "").slice(0, 60));
  if (utm[0]) return `utm:${utm.filter(Boolean).join("/")}`;
  try {
    const r = new URL(document.referrer);
    return r.host === window.location.host ? "" : r.origin + r.pathname;
  } catch {
    return "";
  }
}

export function VisitTracker() {
  const path = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!path || last.current === path) return;
    const first = last.current === null;
    last.current = path;
    const consent = readConsent();
    if (consent === "denied" || navigator.webdriver) return;
    fetch(`${API}/api/public/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      keepalive: true,
      body: JSON.stringify({
        surface: "website",
        path: window.location.pathname,
        referrer: first ? source() : "",
        sessionId: sessionId(consent === "granted"),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
        language: navigator.language || "",
        viewerType: "guest",
      }),
    }).catch(() => { /* sayım siteyi asla bozmaz */ });
  }, [path]);

  return null;
}
