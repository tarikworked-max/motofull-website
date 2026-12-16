"use client";

/**
 * İlk ziyarette "servis mi, motorcu mu?" seçimi.
 * Seçim localStorage'da (mf-audience) tutulur; bir kez sorulur.
 * Arama motorları JS çalıştırmasa da sayfanın kendisi görünür kalır.
 */

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bike, Wrench } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Logo } from "./ui";
import { useLocalePath, useT, rich } from "./i18n-provider";

const KEY = "mf-audience";

export function rememberAudience(v: "service" | "driver") {
  try { localStorage.setItem(KEY, v); } catch { /* gizli mod */ }
}

export function AudienceChooser() {
  const router = useRouter();
  const t = useT();
  const lp = useLocalePath();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen: string | null = null;
    try { seen = localStorage.getItem(KEY); } catch { seen = "service"; }
    const forced = new URLSearchParams(window.location.search).has("for");
    if (!seen && !forced) setShow(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [show]);

  const pick = (v: "service" | "driver") => {
    rememberAudience(v);
    setShow(false);
    if (v === "driver") router.push(lp("/driver"));
  };

  const cards = [
    { v: "service" as const, icon: Wrench, eyebrow: t("MotoFull for services"), t: t("I run a workshop or fleet"), d: t("Work orders, customers, parts, appointments and service history for motorcycle workshops and rental fleets.") },
    { v: "driver" as const, icon: Bike, eyebrow: "MotoFull Driver", t: t("I ride a motorcycle"), d: t("Free app for riders: maintenance reminders, documents, expenses, AI assistant, workshops and SOS.") },
  ];

  const feats = {
    service: [t("Work orders & invoices"), t("Appointments"), t("Parts & inventory"), t("OBD diagnostics")],
    driver: [t("Maintenance reminders"), t("AI assistant"), t("Find a workshop"), t("Emergency help")],
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] overflow-y-auto bg-[#f4f5f8]"
          initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}
          role="dialog" aria-modal="true" aria-labelledby="chooser-title"
        >
          {/* Arka plan: ince ızgara + iki yumuşak renk lekesi (durağan) */}
          <div className="grid-bg pointer-events-none fixed inset-0 opacity-70" aria-hidden="true" />
          <div className="pointer-events-none fixed -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#1e293b]/10 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none fixed -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-4 py-8 sm:px-6 sm:py-10">
            <motion.div
              className="text-center"
              initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-center"><Logo /></div>
              <h2 id="chooser-title" className="mt-5 font-display text-[2rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl">
                {rich(t("Welcome to MotoFull. <b>Who are you?</b>"))}
              </h2>
              <p className="mt-3 text-sm text-slate-500 sm:text-base">{t("Pick one — you can switch anytime from the menu.")}</p>
            </motion.div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6">
              {cards.map((c, i) => {
                const dark = c.v === "service";
                return (
                  <motion.button
                    key={c.v}
                    onClick={() => pick(c.v)}
                    initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -10, scale: 1.04 }} whileTap={{ scale: 0.98 }}
                    className={`keep-dark group relative flex flex-col overflow-hidden rounded-3xl sm:rounded-[2rem] text-left outline-none ring-accent/70 focus-visible:ring-4 ${
                      dark
                        ? "bg-gradient-to-br from-[#0f172a] via-[#162033] to-[#1e293b] shadow-[0_40px_80px_-40px_rgba(15,23,42,0.8)]"
                        : "bg-gradient-to-br from-[#ff8a3d] via-accent to-[#e2540d] shadow-[0_40px_80px_-40px_rgba(255,107,26,0.8)]"
                    }`}
                  >
                    {/* Parıltı: üzerine gelince kart boyunca geçen ışık */}
                    <span className="pointer-events-none absolute inset-y-0 -left-1/2 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[450%]" aria-hidden="true" />

                    {/* Metin */}
                    <div className="relative z-10 p-4 sm:p-9">
                      <div className="flex items-center justify-between">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${dark ? "bg-accent text-white" : "bg-white/20 text-white ring-1 ring-white/30"}`}>
                          <c.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                        </span>
                        <span className="hidden rounded-full bg-white/10 px-3 py-1 text-[11px] sm:inline font-semibold uppercase tracking-widest text-white/80 ring-1 ring-white/15">
                          {c.eyebrow}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[1.05rem] font-bold leading-tight text-white sm:mt-6 sm:text-[2rem]">{c.t}</h3>
                      <p className={`mt-3 hidden max-w-md text-sm leading-relaxed sm:block sm:text-base ${dark ? "text-slate-300" : "text-white/85"}`}>{c.d}</p>
                      <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
                        {feats[c.v].map((f) => (
                          <li key={f} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/10">{f}</li>
                        ))}
                      </ul>
                      <span className={`mt-3 inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:mt-7 sm:gap-2 sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm font-semibold shadow-lg transition group-hover:gap-3 ${dark ? "bg-accent text-white" : "bg-white text-[#c2410c]"}`}>
                        {t("Continue")} <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Görsel: gerçek ekranlar, kartın altından taşar */}
                    <div className="relative mt-auto h-40 sm:h-64" aria-hidden="true">
                      {dark ? (
                        <>
                          <div className="absolute -bottom-6 left-3 right-10 overflow-hidden rounded-t-xl sm:rounded-t-2xl border border-white/10 bg-white shadow-2xl transition duration-700 group-hover:-translate-y-6 group-hover:scale-[1.03] sm:left-9 sm:right-32">
                            <div className="flex gap-1 border-b border-black/5 bg-slate-50 px-3 py-2">
                              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" /><span className="h-2 w-2 rounded-full bg-[#febc2e]" /><span className="h-2 w-2 rounded-full bg-[#28c840]" />
                            </div>
                            <Image src="/screens/dashboard.webp" alt="" width={900} height={560} className="block h-auto w-full" />
                          </div>
                          <div className="absolute -bottom-16 right-2 w-16 rotate-6 rounded-[1rem] border-[3px] sm:rounded-[1.3rem] sm:border-4 border-slate-800 bg-slate-800 shadow-2xl transition duration-700 group-hover:-translate-y-5 group-hover:rotate-3 sm:right-9 sm:w-32">
                            <Image src="/screens/mobile-home.webp" alt="" width={300} height={650} className="block h-auto w-full rounded-[1rem]" />
                          </div>
                        </>
                      ) : (
                        <div className="absolute inset-x-0 -bottom-16 flex items-end justify-center gap-1.5 sm:-bottom-28 sm:gap-5">
                          {["/screens/driver/care.webp", "/screens/driver/home.webp", "/screens/driver/sos.webp"].map((src, k) => (
                            <div
                              key={src}
                              className={`rounded-[0.9rem] border-[3px] border-slate-900 sm:rounded-[1.3rem] sm:border-4 bg-slate-900 shadow-2xl transition duration-700 ${
                                k === 1
                                  ? "z-10 w-20 group-hover:-translate-y-8 group-hover:scale-105 sm:w-40"
                                  : `hidden w-24 opacity-95 sm:block sm:w-32 ${k === 0 ? "-rotate-6 group-hover:-translate-y-2 group-hover:-rotate-9" : "rotate-6 group-hover:-translate-y-2 group-hover:rotate-9"}`
                              }`}
                            >
                              <Image src={src} alt="" width={300} height={650} className="block h-auto w-full rounded-[1rem]" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
