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
import { Logo } from "./ui";

const KEY = "mf-audience";

export function rememberAudience(v: "service" | "driver") {
  try { localStorage.setItem(KEY, v); } catch { /* gizli mod */ }
}

export function AudienceChooser() {
  const router = useRouter();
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
    if (v === "driver") router.push("/driver");
  };

  const cards = [
    { v: "service" as const, icon: Wrench, eyebrow: "MotoFull for services", t: "I run a workshop or fleet", d: "Work orders, customers, parts, appointments and service history for motorcycle workshops and rental fleets." },
    { v: "driver" as const, icon: Bike, eyebrow: "MotoFull Driver", t: "I ride a motorcycle", d: "Free app for riders: maintenance reminders, documents, expenses, AI assistant, workshops and SOS." },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-navy/80 p-5 backdrop-blur-xl"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          role="dialog" aria-modal="true" aria-labelledby="chooser-title"
        >
          <div className="grid-bg absolute inset-0" aria-hidden="true" />
          <motion.div
            className="relative w-full max-w-4xl py-8 text-center"
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex justify-center"><Logo /></div>
            <h2 id="chooser-title" className="mt-6 font-display text-3xl font-bold text-frost sm:text-5xl">
              Who are you <span className="text-gradient">riding with?</span>
            </h2>
            <p className="mt-3 text-mist">Pick one — you can switch anytime from the menu.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {cards.map((c, i) => (
                <motion.button
                  key={c.v}
                  onClick={() => pick(c.v)}
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.1 }}
                  className="sheen card-hover glass-strong group rounded-3xl p-8 text-left outline-none ring-accent/60 focus-visible:ring-2"
                >
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/12 text-accent transition group-hover:bg-accent group-hover:text-white">
                    <c.icon className="h-7 w-7" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">{c.eyebrow}</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-frost">{c.t}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{c.d}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent">
                    Continue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
