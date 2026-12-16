"use client";

/**
 * site-v3 — Aralık 2026 yenilemesi.
 *
 * KURALLAR (değiştirmeden önce oku):
 *  - Tüm ürün görselleri /public/screens altındaki GERÇEK panel ve mobil
 *    ekran görüntüleridir (yerel demo verisi, aydınlık tema). Arayüz
 *    burada yeniden ÇİZİLMEZ; eski product-ui.tsx kodla çizilmiş sahte
 *    ekranlardı.
 *  - Buradaki her özellik panel/mobil kodunda doğrulandı (Ara 2026).
 *    Ayrı bir "kiralama modülü" YOK; filolar için anlatılan şey servis
 *    geçmişi + bakım hatırlatmasıdır. Olmayan bir modülü ilan etme.
 *  - Sosyal kanıt, müşteri sayısı, puan YOK — doğrulanabilir değil.
 */

import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight, BellRing, Boxes, CalendarCheck, ClipboardList, Cpu, Download, FileText,
  Globe2, LayoutDashboard, MessageCircle, QrCode, ShieldCheck, Smartphone, Users, Wrench,
  Bike, KeyRound, Layers, UserCog,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useDemo } from "./demo-modal";
import { Magnetic, Reveal, SectionHeading } from "./ui";
import { TRIAL_DAYS } from "@/lib/pricing";

/* ───────────────────────── Ortak parçalar ───────────────────────── */

function BrowserFrame({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_40px_90px_-40px_rgba(15,23,42,0.45)]">
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-slate-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-slate-500 ring-1 ring-black/5">
          panel.motofull.com.tr
        </span>
      </div>
      <Image src={src} alt={alt} width={1600} height={1000} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

export function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[2.2rem] border-[6px] border-slate-900 bg-slate-900 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.6)] ${className}`}>
      <Image src={src} alt={alt} width={560} height={1215} className="block h-auto w-full rounded-[1.8rem]" />
    </div>
  );
}

/* Hız çizgileri: sağdan sola akan ince turuncu izler — motorun hızı. */
export function SpeedLines() {
  const lines = [12, 26, 38, 52, 64, 78, 88];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {lines.map((top, i) => (
        <span
          key={top}
          className="speed-line"
          style={{ top: `${top}%`, animationDelay: `${i * 0.9}s`, animationDuration: `${3.2 + (i % 3) * 1.1}s` }}
        />
      ))}
    </div>
  );
}

/* ───────────────────────── 1. Hero ───────────────────────── */

const ROTATING = ["workshop.", "rental fleet.", "service team."];

export function HeroV3({ offerBadge = null }: { offerBadge?: string | null }) {
  const { open } = useDemo();
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setW((i) => (i + 1) % ROTATING.length), 2600);
    return () => clearInterval(t);
  }, []);

  /* Panel görüntüsü kaydırdıkça eğik duruştan düze iner. */
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [22, 0]), { stiffness: 90, damping: 22 });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.9, 1]), { stiffness: 90, damping: 22 });
  const phoneY = useTransform(scrollYProgress, [0, 1], [80, -10]);

  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="aurora left-1/2 top-[-280px] h-[560px] w-[880px] -translate-x-1/2 bg-accent/15" aria-hidden="true" />
      <SpeedLines />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {offerBadge && (
            <a href="#fiyatlar" className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-300">
              {offerBadge}
            </a>
          )}
          <motion.span
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-mist"
          >
            <Bike className="h-4 w-4 text-accent" /> Service management software for motorcycles
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-frost sm:text-6xl lg:text-7xl"
          >
            Run your motorcycle
            <br />
            <span className="relative mt-1 inline-flex h-[1.15em] w-full items-center justify-center overflow-hidden">
              {ROTATING.map((t, i) => (
                <motion.span
                  key={t} aria-hidden={i !== w} initial={false}
                  animate={i === w ? { opacity: 1, x: "0%", filter: "blur(0px)" } : { opacity: 0, x: i < w ? "-40%" : "40%", filter: "blur(8px)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient absolute whitespace-nowrap"
                >
                  {t}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl"
          >
            Work orders, customers and bikes, quotes, parts, appointments and service history — in one place,
            on the desk and on your phone. Riders get a live status link on WhatsApp instead of calling you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Magnetic>
              <button onClick={open} className="pulse-ring glow-orange group relative flex items-center gap-2 rounded-2xl bg-accent px-8 py-4 text-base font-semibold text-white transition hover:bg-accent-soft">
                Start free {TRIAL_DAYS}-day demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>
            <a href="#fiyatlar" className="glass flex items-center gap-2 rounded-2xl px-7 py-4 text-base font-medium text-frost transition hover:bg-white/8">
              See pricing
            </a>
          </motion.div>
          <p className="mt-4 flex items-center gap-2 text-sm text-mist">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> No card required. Cancel nothing.
          </p>
        </div>

        <div ref={ref} className="relative mx-auto mt-14 max-w-5xl [perspective:1600px]">
          <div className="absolute inset-x-10 -top-6 h-full rounded-3xl bg-accent/20 blur-3xl" aria-hidden="true" />
          <motion.div style={{ rotateX, scale, transformOrigin: "50% 0%" }}>
            <BrowserFrame src="/screens/dashboard.webp" alt="MotoFull panel dashboard with open jobs, revenue and recent repairs" priority />
          </motion.div>
          <motion.div style={{ y: phoneY }} className="absolute -bottom-10 -right-4 hidden w-44 md:block lg:-right-16 lg:w-52">
            <Phone src="/screens/mobile-home.webp" alt="MotoFull mobile app home screen" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 2. Kimin için ───────────────────────── */

export function Audience() {
  const cards = [
    {
      icon: Wrench,
      title: "Motorcycle service workshops",
      text: "Open a job in seconds, track it on a board from waiting to delivered, send quotes and PDF reports, and keep every bike's history by plate and mileage.",
      points: ["Work orders & invoices", "Quotes the rider approves online", "Parts that come off stock"],
    },
    {
      icon: KeyRound,
      title: "Rental fleets & tour operators",
      text: "Keep the full service history of every bike in the fleet, see which machine is in the workshop, and get reminded before maintenance is due — not after a breakdown.",
      points: ["History per bike and plate", "Maintenance reminders", "Team access from phone and desk"],
    },
  ];
  return (
    <section id="kimin-icin" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Who it's for" title={<>Built for people who <span className="text-gradient">keep bikes running</span></>} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="sheen card-hover glass h-full rounded-3xl p-8">
                <div>
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-frost">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{c.text}</p>
                  <ul className="mt-5 space-y-2">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-frost">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 3. Ürün turu ───────────────────────── */

const TOUR = [
  { id: "board", icon: ClipboardList, title: "Job board", text: "Every job on one board: waiting, in progress, on hold, ready, delivered. Drag a card to move it — the rider's status link updates too.", src: "/screens/board.webp" },
  { id: "wo", icon: FileText, title: "Work order & quote", text: "Find the customer by phone or plate, add parts and labour, and the total adds up with tax. Create a PDF report or send a quote the rider can approve online.", src: "/screens/work-order.webp" },
  { id: "cust", icon: Users, title: "Customers & bikes", text: "Search by name, phone or plate. Each customer keeps their motorcycles, contact details and full service history. Import or export anytime.", src: "/screens/customers.webp" },
  { id: "appt", icon: CalendarCheck, title: "Appointments", text: "Your appointment book in list or week view, with one-tap reminders. Riders can also book through your own public booking page.", src: "/screens/appointments.webp" },
  { id: "obd", icon: Cpu, title: "OBD diagnostics", text: "Enter fault codes or the rider's complaint, pick the motorcycle from the catalogue, and get likely causes as an ordered checklist. A decision aid — the technician decides.", src: "/screens/obd.webp" },
  { id: "dash", icon: LayoutDashboard, title: "Daily dashboard", text: "Open jobs, bikes ready for pickup, today's revenue, maintenance calls due, low stock and unpaid jobs — the day at a glance.", src: "/screens/dashboard.webp" },
];
const TOUR_MS = 6000;

export function ProductTourV3() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % TOUR.length), TOUR_MS);
    return () => clearTimeout(t);
  }, [i, paused]);
  const cur = TOUR[i];

  return (
    <section id="panel" className="relative overflow-hidden py-20 sm:py-28">
      <div className="aurora aurora-slow right-[-160px] top-[120px] h-[420px] w-[420px] bg-electric/10" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Real screens"
          title={<>This is the panel. <span className="text-gradient">Not a mock-up.</span></>}
          subtitle="Screenshots from MotoFull with demo data. Pick a screen or let it ride."
        />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[340px_1fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {TOUR.map((t, k) => {
              const active = k === i;
              return (
                <button
                  key={t.id} onClick={() => setI(k)}
                  className={`relative min-w-[220px] overflow-hidden rounded-2xl p-4 text-left transition lg:min-w-0 ${active ? "glass-strong border-accent/40 shadow-lg" : "hover:bg-white/5"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${active ? "bg-accent text-white" : "bg-accent/10 text-accent"}`}>
                      <t.icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-semibold text-frost">{t.title}</span>
                  </div>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-2 text-sm leading-relaxed text-mist">
                        {t.text}
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {/* Devir göstergesi gibi dolan çubuk */}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-accent/15">
                      <motion.span
                        key={`${i}-${paused}`}
                        className="block h-full bg-gradient-to-r from-accent to-accent-soft"
                        initial={{ width: "0%" }}
                        animate={{ width: paused ? "100%" : "100%" }}
                        transition={{ duration: paused ? 0 : TOUR_MS / 1000, ease: "linear" }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.id}
                initial={{ opacity: 0, x: 40, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <BrowserFrame src={cur.src} alt={`MotoFull ${cur.title} screen`} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 4. Özellik ızgarası ───────────────────────── */

const FEATURES = [
  { icon: ClipboardList, t: "Work orders & invoices", d: "Parts, labour and tax add up automatically. Status flow from waiting to delivered." },
  { icon: FileText, t: "PDF reports & quotes", d: "One-tap PDF service report. Send a quote; the rider approves or declines from a link." },
  { icon: MessageCircle, t: "WhatsApp tracking link", d: "Share a status link or QR code by WhatsApp or SMS. Riders see progress and photos without calling." },
  { icon: Users, t: "Customer & bike records", d: "Unlimited bikes per customer, searchable by plate, phone or name, with full history." },
  { icon: CalendarCheck, t: "Appointments & online booking", d: "Appointment book with reminders, plus a public booking page for your shop." },
  { icon: BellRing, t: "Maintenance reminders", d: "See which riders are due for service and call them back before they go elsewhere." },
  { icon: Boxes, t: "Parts & inventory", d: "Stock levels, low-stock alerts, barcode lookup and a reorder list." },
  { icon: Cpu, t: "OBD & AI diagnosis", d: "Fault codes and complaints turned into an ordered check list, with a motorcycle catalogue behind it." },
  { icon: Layers, t: "Service templates", d: "Ready service packages — oil service, chain kit, tyres — added to a job in one tap." },
  { icon: UserCog, t: "Team & roles", d: "Add staff, assign technicians and filter to “my jobs”." },
  { icon: Smartphone, t: "Mobile app + desktop", d: "iOS/Android app for the workshop floor, desktop app for the front desk, synced live." },
  { icon: Globe2, t: "21 languages", d: "The panel and the mobile app work in 21 languages." },
  { icon: Download, t: "Your data stays yours", d: "Export customers and service records as CSV (opens in Excel) whenever you like." },
  { icon: QrCode, t: "QR on every job", d: "Scan a job's QR from the phone to open it on the spot." },
];

export function FeatureGridV3() {
  return (
    <section id="ozellikler" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Everything included"
          title={<>What MotoFull <span className="text-gradient">does for you</span></>}
          subtitle="Every plan feature below is live in the product today."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURES.map((f, k) => (
            <Reveal key={f.t} delay={(k % 4) * 0.06}>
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

/* ───────────────────────── 5. Mobil ───────────────────────── */

export function MobileV3() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 90]);
  return (
    <section id="mobil" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Mobile app"
            title={<>The workshop <span className="text-gradient">in your pocket</span></>}
            subtitle="The same data as the panel, on iOS and Android. Open a work order next to the bike, move it along, send the report and the tracking link from the floor."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {["New work order, QR scan and appointment from the home screen", "Status steps: waiting → in progress → completed → delivered", "PDF service report and WhatsApp tracking link in one tap", "Read OBD codes into the job record"].map((p) => (
                <li key={p} className="flex items-start gap-3 text-frost">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div ref={ref} className="relative flex h-[560px] justify-center gap-6">
          <motion.div style={{ y: y1 }} className="w-56 sm:w-60"><Phone src="/screens/mobile-home.webp" alt="MotoFull mobile home" /></motion.div>
          <motion.div style={{ y: y2 }} className="w-56 sm:w-60"><Phone src="/screens/mobile-job.webp" alt="MotoFull mobile job with PDF report and tracking link" /></motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 6. Nasıl çalışır — yol ───────────────────────── */

export function RoadSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const bikeX = useTransform(draw, [0, 1], ["0%", "100%"]);
  const steps = [
    { n: "01", t: "Bike arrives", d: "Search by plate or phone. Customer and bike are filled in; open the work order." },
    { n: "02", t: "Work gets done", d: "Add parts and labour, move the job along the board. The rider follows the link." },
    { n: "03", t: "Handover", d: "PDF report, payment, delivered. The next service date goes into the reminders." },
  ];
  return (
    <section id="surec" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading eyebrow="How it works" title={<>From arrival to <span className="text-gradient">handover</span></>} />
        <div ref={ref} className="relative mt-14">
          {/* Yol: kesik orta çizgi kaydırdıkça dolar, üstünde ilerleyen nokta */}
          <div className="relative mx-2 hidden h-3 rounded-full bg-slate-800/80 md:block">
            <div className="road-dash absolute inset-x-3 top-1/2 h-[2px] -translate-y-1/2" />
            <motion.div style={{ scaleX: draw }} className="absolute inset-y-0 left-0 right-0 origin-left rounded-full bg-gradient-to-r from-accent to-accent-soft opacity-80" />
            <motion.div style={{ left: bikeX }} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white shadow-lg ring-4 ring-accent/20"><Bike className="h-5 w-5" /></span>
            </motion.div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, k) => (
              <Reveal key={s.n} delay={k * 0.12}>
                <div className="glass h-full rounded-2xl p-6">
                  <span className="font-display text-sm font-bold text-accent">{s.n}</span>
                  <h3 className="mt-2 text-lg font-semibold text-frost">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
