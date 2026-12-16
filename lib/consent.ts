/**
 * Analitik onayı — Google Analytics YALNIZ ziyaretçi "Kabul et" derse yüklenir.
 * Anahtar /cookie-policy ve /cerez-politikasi tablolarında listelidir.
 */
export const CONSENT_KEY = "motofull_analytics_consent";
export const CONSENT_EVENT = "motofull-consent-change";
export type Consent = "granted" | "denied" | null;

export function readConsent(): Consent {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(v: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* yazılamazsa onay yalnız bu sayfa için geçerli */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }));
}
