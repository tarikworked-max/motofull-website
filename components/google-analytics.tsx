"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, readConsent } from "@/lib/consent";

/** GA4 ölçüm kimliği (info@motofull hesabı, www.motofull.com.tr akışı). */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-3RDG3LQLCS";

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; __mfGaLoaded?: boolean };

function load() {
  const w = window as GtagWindow;
  if (w.__mfGaLoaded) return;
  w.__mfGaLoaded = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

/**
 * Google Analytics — ONAY KAPISI ARKASINDA. Onay yoksa hiçbir Google betiği
 * yüklenmez, çerez yazılmaz. Onay sonradan verilirse anında yüklenir.
 */
export function GoogleAnalytics() {
  useEffect(() => {
    if (readConsent() === "granted") load();
    const on = (e: Event) => { if ((e as CustomEvent).detail === "granted") load(); };
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);
  return null;
}
