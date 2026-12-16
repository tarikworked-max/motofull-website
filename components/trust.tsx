"use client";

/**
 * trust.tsx — "Bu gercek bir sirket, gercek bir urun" bolumu.
 *
 * NEDEN: Onceki surumde bu bosluk 15 KURGUSAL musteri gorusuyle
 * doldurulmustu (Manchester'dan James, Stuttgart'tan Andrea...). Kart
 * uzerinde "Demo Example" yazsa bile, uydurma isim ve sehirlerle dolu
 * bir referans duvari ziyaretciye "dolandirici" hissi verir — kullanici
 * bunu acikca soyledi. O bolum KALDIRILDI.
 *
 * Yerine gecen sey daha guclu: uydurulamayacak seyler. Yasal unvan,
 * calisan alan adlari, urunun gercekten yaptigi/yapmadigi isler ve
 * "sahte yorum yayinlamiyoruz" taahhudu.
 *
 * BURAYA ASLA: dogrulanmamis musteri sayisi, memnuniyet yuzdesi,
 * uydurma referans, "1000+ atolye bize guveniyor" turu ifade.
 */

import {
  BadgeCheck,
  Database,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  Lock,
  ServerCog,
  ShieldCheck,
  Smile,
} from "lucide-react";
import { company } from "@/lib/company";
import { Reveal, SectionHeading } from "./ui";
import { m } from "@/lib/i18n";
import { useT, rich } from "./i18n-provider";

/* Uydurulamayacak, dogrulanabilir gercekler. */
const facts = [
  {
    icon: Globe2,
    label: m("Where the product lives"),
    value: "panel.motofull.com.tr",
    note: m("The working panel is online right now — the demo signs you into it."),
  },
  {
    icon: FileText,
    label: m("Published legal terms"),
    value: m("Terms, privacy, KVKK, distance sales, refunds"),
    note: m("All linked in the footer, all readable before you pay anything."),
  },
  {
    icon: BadgeCheck,
    label: m("How you can check us"),
    value: `${company.email} · ${company.usPhone}`,
    note: m("Email us, or call or text our US & Canada line. Ask before you commit."),
  },
];

/* Guvenlik/veri tarafi — somut, kontrol edilebilir ifadeler. */
const safeguards = [
  {
    icon: Lock,
    title: m("Encrypted in transit"),
    desc: m("Every connection to the panel runs over HTTPS. No workshop data travels in the clear."),
  },
  {
    icon: Database,
    title: m("Each workshop’s data kept separate"),
    desc: m("Each workshop has a separate account. Your workshop’s data cannot be reached from another workshop."),
  },
  {
    icon: ServerCog,
    title: m("Regular backups"),
    desc: m("Records are backed up regularly, so a broken laptop at the counter is not a lost service history."),
  },
  {
    icon: ShieldCheck,
    title: m("Your data is yours"),
    desc: m("Cancel and your records are not held hostage. We do not sell workshop or customer data to anyone."),
  },
];

/* Atolyede NE DEGISIR.
 *
 * Bu blok, kullanicinin istedigi uc mesaji tasiyor: musteriler daha
 * memnun, isler daha hizli, ogrenmesi kisa.
 *
 * ONEMLI — NEDEN "MUSTERI YORUMU" DEGIL:
 * Bunlar uydurma bir kisinin agzindan "yorum" olarak yazilmadi.
 * Uydurma yorum, tanimi geregi ziyaretcinin GERCEK sanmasi icin
 * yazilir; 6502 sayili kanun ve AB UCPD bunu acikca yasaklar. Ayni
 * mesaj, urunun KENDI sesiyle ve tasarlanmis davranisi anlatarak
 * verilebilir — bu hem yasal hem daha inandiricidir.
 *
 * Her madde, urunun gercekten yaptigi bir seye dayanmalidir. Olculmemis
 * yuzde ("%40 daha hizli") BURAYA DA YAZILMAZ. */
const changes = [
  {
    icon: Smile,
    title: m("Customers stop calling to ask for updates"),
    desc: m("Every motorcycle in the workshop gets a status link. The rider watches the job move instead of phoning to ask — and collects a bike whose full service history they can actually read."),
    proof: m("Customer tracking link · notification when work finishes"),
  },
  {
    icon: Gauge,
    title: m("The same job, far fewer keystrokes"),
    desc: m("Search the plate and the bike, its owner and every past service are already on screen. Parts come off stock as you add them, and the job sheet is a PDF in one step."),
    proof: m("Plate search · linked inventory · one-click job sheet"),
  },
  {
    icon: GraduationCap,
    title: m("Your team is using it the same day"),
    desc: m("Six screens, no training course, no consultant, no setup project. The demo opens with sample workshop data, so nobody has to learn on live customer records."),
    proof: m("Sample data on day one · no migration required"),
  },
];

/* Ne SOYLEMEDIGIMIZ — iddiayi daraltmak, en guclu guven sinyalidir. */
export function Trust() {
  const t = useT();
  return (
    <section id="guven" className="relative overflow-hidden py-24 sm:py-32">
      <div className="aurora aurora-slow left-[-10%] top-1/4 h-[420px] w-[520px] bg-electric/10" aria-hidden="true" />
      <div className="aurora right-[-8%] top-1/2 h-[380px] w-[460px] bg-accent/10" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow={t("Who is behind this")}
          title={
            <>
              {rich(t("A real company with <b>a real product</b>"))}
            </>
          }
          subtitle={t("Software sold to a workshop should be checkable before it is trusted. So here is everything you can verify about us without taking our word for it.")}
        />

        {/* Dogrulanabilir gercekler seridi */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.07}>
              <div className="glass card-hover sheen h-full rounded-2xl p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent">
                  <f.icon className="h-5 w-5" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-mist">{t(f.label)}</p>
                <p className="mt-1.5 break-words font-display text-base font-bold leading-snug text-frost">
                  {t(f.value)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{t(f.note)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Atolyede ne degisir — uc somut fayda, urunun kendi sesiyle. */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {changes.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="card-hover sheen glass flex h-full flex-col rounded-3xl p-7">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-semibold leading-snug text-frost">{t(c.title)}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-mist">{t(c.desc)}</p>
                {/* Her iddianin altinda onu SAGLAYAN ozellik yazar.
                    Kanitsiz bir fayda cumlesi, uydurma yorumdan cok da
                    farkli degildir. */}
                <p className="mt-5 border-t border-white/8 pt-4 text-xs font-medium text-accent-soft">
                  {t(c.proof)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>


        {/* Guvenlik */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {safeguards.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="glass card-hover h-full rounded-2xl p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/12 text-emerald-300">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mb-2 font-display text-lg font-semibold text-frost">{t(s.title)}</h3>
                <p className="text-sm leading-relaxed text-mist">{t(s.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
