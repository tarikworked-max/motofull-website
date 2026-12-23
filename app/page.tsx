import { headers } from "next/headers";
import { m } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n-server";

export async function generateMetadata() {
  return localizedMetadata(
    "/",
    m("MotoFull — Workshop Management for Motorcycle Service"),
    m("MotoFull is workshop management software for motorcycle service businesses. Customers, motorcycle history, work orders, inventory, maintenance reminders and AI-assisted diagnosis in one panel. Free 7-day demo."),
  );
}
import { marketFromCountry } from "@/lib/pricing";
import { getLivePricing } from "@/lib/livePricing";
import { DemoProvider } from "@/components/demo-modal";
import { Navbar } from "@/components/navbar";
import { Audience, FeatureGridV3, HeroV3, MobileV3, ProductTourV3, RoadSteps } from "@/components/site-v3";
import { FAQ, Pricing } from "@/components/social";
import { Trust } from "@/components/trust";
import { Contact, Footer, StickyCTA, WhatsAppButton } from "@/components/contact-footer";
import { ScrollProgress } from "@/components/ui";
import { AudienceChooser } from "@/components/audience-chooser";

/**
 * PAZAR SUNUCUDA COZULUR.
 *
 * Vercel her istege ziyaretcinin ulkesini `x-vercel-ip-country` olarak
 * ekler. Fiyati tarayicidaki dil/saat dilimine gore secseydik kullanici
 * kendi fiyatini secebilirdi; bu degerler serbestce degistirilebilir.
 *
 * Baslik yoksa marketFromCountry Avrupa'ya (dusuk fiyata) duser.
 */
export default async function Home() {
  const country = (await headers()).get("x-vercel-ip-country");
  const market = marketFromCountry(country);

  /* Fiyat SUNUCUDAN, istek aninda okunur — panelden yapilan degisiklik
     bu siteyi yeniden dagitmadan yayina girsin diye. Cagri basarisiz
     olursa getLivePricing koddaki tabloya duser; sayfa hicbir durumda
     fiyatsiz kalmaz ve bu cagri icin beklemez (3 sn zaman asimi). */
  const live = await getLivePricing(market, country);

  return (
    <DemoProvider>
      <AudienceChooser />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroV3 offerBadge={live.campaign ? (live.campaign.badge.en || live.campaign.badge.tr) : null} />
        <Audience />
        <ProductTourV3 />
        <FeatureGridV3 />
        <MobileV3 />
        <RoadSteps />
        {/* Sahte referans yok: Trust yalnızca doğrulanabilir şirket gerçeklerini gösterir. */}
        <Trust />
        <Pricing market={market} live={live} />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <StickyCTA />
    </DemoProvider>
  );
}
