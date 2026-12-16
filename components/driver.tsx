"use client";

/**
 * MotoFull Driver — motorcu tarafının sitesi (Ara 2026).
 *
 * KURALLAR: servis sayfasıyla (site-v3) aynı görsel dil. Görseller
 * /public/screens/driver altındaki GERÇEK mobil ekranlardır (yerel demo
 * motorcu, aydınlık tema). Buradaki her özellik mobil/src/app/rider*
 * kodunda var; olmayan bir şeyi ilan etme. Mağaza bağlantıları tek yerde.
 */

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Bike, Bot, CalendarClock, FileText, LifeBuoy, MapPin, Receipt,
  Search, Share2, ShieldCheck, Star, Wrench,
} from "lucide-react";
import { useRef } from "react";
import { Reveal, SectionHeading } from "./ui";
import { Phone, SpeedLines } from "./site-v3";

export const APP_STORE_URL = "https://apps.apple.com/app/id6824628068";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.motofull.mobile";

/* ───────── Mağaza rozetleri ───────── */

function AppleLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.6c-.02-2.3 1.88-3.41 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.73c1.25-.02 2.04-1.13 2.8-2.25.88-1.29 1.25-2.54 1.27-2.6-.03-.01-2.44-.94-2.48-3.72zM14.07 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.29z" />
    </svg>
  );
}

function PlayLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#00D7FE" d="M3.6 2.3c-.3.3-.4.7-.4 1.2v17c0 .5.1.9.4 1.2l9.3-9.7z" />
      <path fill="#FFCE00" d="M16 15.2 12.9 12l3.1-3.2 3.7 2.1c1 .6 1 1.6 0 2.2z" />
      <path fill="#FF3A44" d="M16 15.2 12.9 12l-9.3 9.7c.4.4.9.4 1.6.1z" />
      <path fill="#00F076" d="M16 8.8 5.2 2.2c-.7-.3-1.2-.3-1.6.1l9.3 9.7z" />
    </svg>
  );
}

export function StoreBadges({ center = false }: { center?: boolean }) {
  const cls =
    "keep-dark group flex items-center gap-3 rounded-2xl bg-slate-950 px-5 py-3 text-white ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:ring-accent/50";
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${center ? "items-center justify-center" : ""}`}>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Download MotoFull on the App Store">
        <AppleLogo className="h-7 w-7" />
        <span className="text-left leading-tight">
          <span className="block text-[11px] text-white/70">Download on the</span>
          <span className="block text-lg font-semibold">App Store</span>
        </span>
      </a>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Get MotoFull on Google Play">
        <PlayLogo className="h-7 w-7" />
        <span className="text-left leading-tight">
          <span className="block text-[11px] text-white/70">Get it on</span>
          <span className="block text-lg font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}

/* ───────── 1. Hero ───────── */

export function DriverHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-20, 60]);
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="aurora left-1/2 top-[-280px] h-[560px] w-[880px] -translate-x-1/2 bg-accent/15" aria-hidden="true" />
      <SpeedLines />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-mist"
          >
            <Bike className="h-4 w-4 text-accent" /> MotoFull Driver · free for riders
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-frost sm:text-6xl"
          >
            Your motorcycle,
            <br />
            <span className="text-gradient">in your pocket.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-mist sm:text-xl lg:mx-0"
          >
            Know what service is due, keep your documents and expenses, find a workshop, ask the AI assistant
            and call for help on the road — in one free app.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex justify-center lg:justify-start"
          >
            <StoreBadges />
          </motion.div>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-mist lg:justify-start">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> Free to download. No card required.
          </p>
        </div>
        <div ref={ref} className="relative flex h-[560px] justify-center gap-6">
          <div className="absolute inset-x-10 top-10 h-3/4 rounded-3xl bg-accent/20 blur-3xl" aria-hidden="true" />
          <motion.div style={{ y: y1 }} className="relative w-56 sm:w-60"><Phone src="/screens/driver/home.webp" alt="MotoFull Driver home screen with next service and insurance reminder" /></motion.div>
          <motion.div style={{ y: y2 }} className="relative hidden w-56 sm:block sm:w-60"><Phone src="/screens/driver/care.webp" alt="MotoFull Driver maintenance plan" /></motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 2. Özellik turu (gerçek ekranlar) ───────── */

const SHOWCASE = [
  { icon: CalendarClock, t: "Know what's due", d: "Your bike's maintenance plan by kilometres and date. See what's next and how far away it is — before it's late.", src: "/screens/driver/care.webp" },
  { icon: Bot, t: "AI assistant, built for bikes", d: "Describe a noise or a problem and get likely causes and what to check. Included free every month.", src: "/screens/driver/assistant.webp" },
  { icon: MapPin, t: "Find a workshop", d: "Workshops near you that take online bookings, with ratings from other riders.", src: "/screens/driver/shops.webp" },
  { icon: LifeBuoy, t: "SOS on the road", d: "Nearest towing and repair from map data, one tap to call.", src: "/screens/driver/sos.webp" },
];

export function DriverShowcase() {
  return (
    <section id="ozellikler" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Real screens"
          title={<>Everything your bike needs. <span className="text-gradient">One app.</span></>}
          subtitle="Screenshots from the MotoFull app with demo data."
        />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWCASE.map((s, k) => (
            <Reveal key={s.t} delay={k * 0.08}>
              <div className="flex h-full flex-col">
                <div className="mx-auto w-52"><Phone src={s.src} alt={`MotoFull Driver — ${s.t}`} /></div>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"><s.icon className="h-[18px] w-[18px]" /></span>
                  <h3 className="font-semibold text-frost">{s.t}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 3. Özellik ızgarası ───────── */

const FEATURES = [
  { icon: CalendarClock, t: "Maintenance reminders", d: "Service plan by km and date, with reminder emails before it's due." },
  { icon: FileText, t: "Documents & expiry", d: "Insurance, inspection and licence dates in one place — reminded before they expire." },
  { icon: Receipt, t: "Expenses", d: "Fuel, parts and service costs, so you know what your bike really costs." },
  { icon: Wrench, t: "Service history", d: "Records from MotoFull workshops land in your app. Scan the job's QR to add it." },
  { icon: Share2, t: "Share your history", d: "Send a link to your bike's service history — useful when you sell it." },
  { icon: Search, t: "Used-bike check", d: "Open the seller's MotoFull history link and check the service record and mileage before you buy." },
  { icon: Star, t: "Workshop reviews", d: "Rate the workshops you used and read what other riders say." },
  { icon: Bot, t: "AI assistant", d: "Ask about your bike in plain words. Free monthly questions included." },
  { icon: LifeBuoy, t: "Emergency help", d: "Nearest towing and repair on the map, wherever you break down." },
];

export function DriverFeatures() {
  return (
    <section id="neler-var" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Everything included" title={<>What MotoFull Driver <span className="text-gradient">does for you</span></>} subtitle="Every feature below is live in the app today." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, k) => (
            <Reveal key={f.t} delay={(k % 3) * 0.06}>
              <div className="group card-hover glass h-full rounded-2xl p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-accent group-hover:text-white">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="font-semibold text-frost">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 4. İndir ───────── */

export function DriverDownload() {
  return (
    <section id="indir" className="relative overflow-hidden py-20 sm:py-28">
      <div className="aurora left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 bg-accent/12" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
        <SectionHeading eyebrow="Get the app" title={<>Ride a motorcycle? <span className="text-gradient">Get it free.</span></>} subtitle="iPhone and Android. Sign up in the app and choose “I'm a rider”." />
        <div className="mt-10"><StoreBadges center /></div>
        <p className="mt-10 text-sm text-mist">
          Run a workshop or a rental fleet?{" "}
          <a href="/" className="inline-flex items-center gap-1 font-semibold text-accent hover:text-accent-soft">
            See MotoFull for services <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </section>
  );
}

/* Mobil altta sabit indirme çubuğu — servis tarafındaki StickyCTA'nın eşi. */
export function DriverStickyCTA() {
  return (
    <div className="glass-strong fixed inset-x-0 bottom-0 z-[70] border-t border-white/10 p-3 lg:hidden">
      <a href="/indir" className="block w-full rounded-xl bg-accent py-3.5 text-center font-semibold text-white glow-orange">
        Download free app
      </a>
    </div>
  );
}
