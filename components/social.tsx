"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Building2, ChevronDown, Rocket, Warehouse } from "lucide-react";
import { useState } from "react";
import { Reveal, SectionHeading } from "./ui";
import { company } from "@/lib/company";
import { PLANS, TRIAL_DAYS, MARKET_CURRENCY, formatPrice, type Market } from "@/lib/pricing";
import type { LivePricing } from "@/lib/livePricing";
import { m } from "@/lib/i18n";
import { useT, rich } from "./i18n-provider";

/* --- Testimonials --- KALDIRILDI (kalici karar)
   Burada 15 KURGUSAL musteri gorusu vardi: uydurma isimler, uydurma
   atolyeler, uydurma sehirler. Kartlarda "Demo Example" etiketi olsa
   bile bir referans duvari, ziyaretcide dolandiricilik hissi
   yaratiyordu ve kullanici bunu acikca bildirdi.
   Yerine components/trust.tsx geldi: dogrulanabilir sirket bilgisi ve
   acik bir "ne iddia ETMIYORUZ" bolumu.
   GERI EKLEMEYIN. Gercek, adiyla yayinlanmasina IZIN VERILMIS bir
   musteri gorusu geldiginde trust.tsx icine, kaynagiyla eklenir. */


/* --- Pricing ---
   Fiyatlar lib/pricing.ts'ten okunur; burada sayı yazılmaz. Aynı fiyatı
   iki yerde tutmak, birinde değiştirip diğerini unutmak demektir —
   gösterilen tutarla tahsil edilen tutarın ayrışması tüketici hukuku
   sorunudur. */
const PLAN_ICONS: Record<string, typeof Rocket> = {
  starter: Rocket,
  pro: Warehouse,
  enterprise: Building2,
};

/**
 * Fiyat bolumu.
 *
 * `market` SUNUCUDAN gelir (app/page.tsx, ziyaretcinin IP ulkesi).
 * Bilesen icinde tahmin YAPILMAZ: tarayici dili/saat dilimi kullanici
 * tarafindan degistirilebilir, yani fiyati kullanici secebilirdi.
 */
export function Pricing({ market = "EU", live }: { market?: Market; live?: LivePricing }) {
  /* Para birimi ve tutarlar SUNUCUDAN gelen canli yanittan okunur.
     `live` verilmezse (API ulasilamadi) koddaki tabloya dusulur —
     fiyatsiz bir satis sayfasi, biraz bayat fiyattan daha kotudur.

     BU YALNIZCA YEDEK YOLUN BIRIMI. Gercek etiket PAKET BASINA okunur
     (asagida `planCurrency`): sunucu bir paketin fiyatini baska bir
     birime dusurmus olabilir ve tutari ziyaretcinin pazar biriminde
     ETIKETLEMEK 99 EUR'yu "99 TL" gostermek demektir. */
  const t = useT();
  const currency = live?.currency ?? MARKET_CURRENCY[market];
  const trialDays = live?.trialDays ?? TRIAL_DAYS;
  const campaign = live?.campaign ?? null;

  /* Demo modalı ARTIK BURADAN AÇILMIYOR: ücretli paketin düğmesi
     /abonelik sayfasına gidiyor, demo paketininki doğrudan kayıt
     adresine. Kullanılmayan `open` bırakmak, sonradan okuyanı
     "burada bir modal var" diye yanıltırdı. */

  return (
    <section id="fiyatlar" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow={t("Plans")}
          title={
            <>
              {rich(t("One subscription. <b>Everything included.</b>"))}
            </>
          }
          subtitle={t("Work orders, OBD diagnosis, inventory, bookings and a mobile app in one subscription — no separate tools to pay for. Start with a free {n}-day demo, no card required.", { n: trialDays })}
        />
        {/* Onaylı ifade (Ara 2026). Mutlak "en ucuz" iddiası YOK —
            rakip karşılaştırmasıyla desteklenmeden yazılmaz. */}
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium text-accent">
          {t("Found the same features for less? Tell us.")}
        </p>

        {/* Kampanya rozeti. Sunucu kampanyayi YALNIZCA gecerliyse
            gonderir (tarih penceresi ve kapsam orada kontrol edildi),
            bu yuzden burada varlik kontrolu yeterlidir. Site Ingilizce
            oldugu icin Ingilizce metin; girilmemisse Turkcesine dusulur. */}
        {campaign && (campaign.badge.en || campaign.badge.tr) && (
          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-300">
              {campaign.badge.en || campaign.badge.tr}
            </span>
          </div>
        )}

        {/* Fiyatlar ARTIK GOSTERILIYOR. Para birimi ziyaretcinin IP
            ulkesinden SUNUCUDA secilir; sayfada para birimi secici YOK —
            kullaniciya sectirmek, Amerika pazarindaki bir ziyaretcinin
            Avrupa fiyatini secmesi demekti.
            Su an yalnizca aylik tutar gosteriliyor; yillik fiyatlar
            lib/pricing.ts icinde hazir duruyor. */}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {PLANS.map((p, i) => {
            const Icon = PLAN_ICONS[p.id] ?? Rocket;
            const isDemo = p.id === "demo";

            /* Canli fiyat varsa o gecerlidir; yoksa koddaki tabloya
               dusulur. `contactOnly` paketlerde tutar null kalir ve
               asagida "Contact us" gosterilir. */
            const lp = live?.byPlan[p.id];
            const staticPrice = p.price ? p.price[currency] : null;
            const monthly = lp
              ? (lp.contactOnly ? null : lp.amount)
              : (staticPrice ? staticPrice.monthly : null);
            const originalMonthly = lp ? lp.originalAmount : (staticPrice ? staticPrice.monthly : null);
            const discounted = !!(lp && lp.discounted);
            /* Tutarin KENDI birimi. Ust duzey `currency` ziyaretcinin
               pazar birimidir; sunucu o birimde fiyat bulamayip baska
               birime dusmus olabilir. */
            const planCurrency = lp ? lp.currency : currency;

            return (
              <Reveal key={p.id} delay={i * 0.08}>
                <div
                  className={`card-hover relative flex h-full flex-col rounded-3xl p-7 ${
                    p.highlight
                      ? "border border-accent/40 bg-accent/[0.07] glow-orange"
                      : "glass"
                  }`}
                >
                  {p.highlight && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1 text-xs font-bold text-white">
                      {t("Most popular")}
                    </span>
                  )}
                  {isDemo && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500 px-4 py-1 text-xs font-bold text-white">
                      {t("Free")}
                    </span>
                  )}

                  <span
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${
                      p.highlight ? "bg-accent text-white" : "bg-accent/12 text-accent"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>

                  <h3 className="font-display text-2xl font-bold text-frost">{p.name}</h3>
                  <p className="mt-1 text-sm text-mist">{t(p.tagline)}</p>

                  {/* Fiyat alani.
                      Demo ucretsiz; Pro'da ziyaretcinin pazarindaki tutar;
                      Kurumsal'da UYDURMA rakam yerine "iletisime gecin". */}
                  <div className="mt-6 min-h-[76px]">
                    {isDemo ? (
                      <>
                        <span className="font-display text-3xl font-bold text-frost">
                          {t("Free for {n} days", { n: trialDays })}
                        </span>
                        <p className="mt-1.5 text-xs text-mist">{t("No card required.")}</p>
                      </>
                    ) : monthly !== null ? (
                      <>
                        {/* Indirimliyse ESKI fiyat da gosterilir. Indirimi
                            yalnizca dusuk rakamla duyurmak, indirim
                            oldugunu gorunmez kilar. */}
                        {discounted && originalMonthly !== null && (
                          <span className="mr-2 font-display text-2xl font-bold text-mist line-through">
                            {formatPrice(originalMonthly, planCurrency)}
                          </span>
                        )}
                        <span className="font-display text-4xl font-bold text-frost">
                          {formatPrice(monthly, planCurrency)}
                        </span>
                        <span className="ml-1.5 text-sm text-mist">{t("/ month")}</span>
                        <p className="mt-1.5 text-xs text-mist">
                          {t("Billed monthly. Cancel anytime.")}
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="font-display text-3xl font-bold text-frost">
                          {t("Contact us")}
                        </span>
                        <p className="mt-1.5 text-xs text-mist">
                          {t("Tell us your workshop size and we will scope it with you.")}
                        </p>
                      </>
                    )}
                  </div>

                  <ul className="mt-6 space-y-1.5 border-y border-white/10 py-4 text-xs text-mist">
                    <li>{t(p.limits.customers)}</li>
                    <li>{t(p.limits.records)}</li>
                    <li>{t(p.limits.ai)}</li>
                    <li>{t(p.limits.users)}</li>
                  </ul>

                  <ul className="mt-5 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-frost">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        {t(f)}
                      </li>
                    ))}
                  </ul>

                  {isDemo ? (
                    <a
                      href={`${company.panelUrl}/demo-kayit`}
                      className="mt-8 block w-full rounded-xl bg-accent px-6 py-3.5 text-center font-semibold text-white transition hover:bg-accent-soft"
                    >
                      {t("Start {n}-day demo", { n: TRIAL_DAYS })}
                    </a>
                  ) : (
                    /* ÜCRETLİ PAKET → SİTEDEKİ /abonelik SAYFASI.
                       Doğrudan panele atılmaz: iyzico incelemesine
                       yalnızca bu alan adı verildi, dolayısıyla fiyat,
                       satıcı bilgisi, ödeme yöntemleri ve sözleşmeler
                       SİTEDE görünmek zorunda. Kayıt adımı oradaki
                       düğmeden devam eder. */
                    <a
                      href="/abonelik"
                      className="mt-8 block w-full rounded-xl bg-accent px-6 py-3.5 text-center font-semibold text-white transition hover:bg-accent-soft"
                    >
                      {t("Subscribe")}
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-mist">
          {t("Every paid plan starts with the same free {n}-day demo.", { n: TRIAL_DAYS })}
        </p>
      </div>
    </section>
  );
}

/* --- FAQ ---
   Yalnizca urunun GERCEKTEN yaptigi seyler iddia edilir.
   Desteklenmeyen ozellik vaadi verilmez. */
const faqs = [
  {
    q: m("Who is MotoFull for?"),
    a: m("Motorcycle workshops and service centres — from a single-bay independent shop to a multi-location business. It is built around motorcycle servicing specifically, not adapted from generic car garage software."),
  },
  {
    q: m("Can a small workshop use it?"),
    a: m("Yes. A one or two person workshop can use the same customer records, work orders and service history as a larger shop. There is no minimum team size."),
  },
  {
    q: m("Can I use MotoFull on a tablet?"),
    a: m("Yes. The panel is web based and responsive, so technicians can use it on a tablet at the bench instead of walking back to a desktop."),
  },
  {
    q: m("Can I add a motorcycle that is not in the catalogue?"),
    a: m("Yes. The built-in catalogue is a starting point, but you can record any motorcycle manually with its own details, and it will still carry full service history."),
  },
  {
    q: m("Can I find a returning customer quickly?"),
    a: m("Yes. You can search by customer name, phone number or vehicle and open their previous work without re-entering their details."),
  },
  {
    q: m("How long is the demo?"),
    a: m("The demo runs for {n} days and does not require a card. It opens with sample workshop data so you can see how MotoFull behaves before entering anything real."),
  },
  {
    q: m("What happens after the {n} days?"),
    a: m("Your demo access becomes restricted, but your data is not deleted automatically. If you continue on a paid plan, you keep what you entered."),
  },
  {
    q: m("Is my customer data isolated from other workshops?"),
    a: m("Yes. Each workshop has a separate account and its data belongs only to that account. One workshop cannot see another workshop's customers, vehicles or records."),
  },
  {
    q: m("Can MotoFull be used outside Turkey?"),
    a: m("Yes. MotoFull is designed for motorcycle service businesses in any country. The website, the panel and the mobile app are available in 21 languages."),
  },
  {
    q: m("Does MotoFull handle inventory?"),
    a: m("Yes. You can track parts and stock, and link parts used to the work order they were consumed on."),
  },
  {
    q: m("Does MotoFull support multiple technicians?"),
    a: m("Yes. Multiple users can work in the same workshop account, and work orders show who is handling which job. The number of users depends on your plan."),
  },
  {
    q: m("What are the AI features?"),
    a: m("MotoFull includes an AI assistant and OBD/ECU fault-code support that suggest where to look first during diagnosis. It is a decision aid for the technician, not an automatic repair decision."),
  },
  {
    q: m("Can I manage full service history?"),
    a: m("Yes. Every service record stays attached to the motorcycle, so the next technician can see what was done previously before opening the job."),
  },
  {
    q: m("Do my customers get notified when work is finished?"),
    a: m("Yes. MotoFull can generate a public tracking link so customers can check the status of their motorcycle themselves instead of calling the workshop."),
  },
];

export function FAQ() {
  const t = useT();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="sss" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          eyebrow={t("FAQ")}
          title={
            <>
              {rich(t("Frequently asked <b>questions</b>"))}
            </>
          }
        />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className={`glass overflow-hidden rounded-2xl transition ${isOpen ? "border-accent/30" : ""}`}>
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display font-semibold text-frost">{t(f.q, { n: TRIAL_DAYS })}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-6 leading-relaxed text-mist">{t(f.a, { n: TRIAL_DAYS })}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}