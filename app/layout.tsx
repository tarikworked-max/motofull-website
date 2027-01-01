import { headers } from "next/headers";
import { DEFAULT_LANG, htmlLang, isLang, loadDict, type Lang } from "@/lib/i18n";
import { I18nProvider } from "@/components/i18n-provider";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { StorageNotice } from "@/components/storage-notice";
import { GoogleAnalytics } from "@/components/google-analytics";
import { VisitTracker } from "@/components/visit-tracker";
import { AdClickHandoff } from "@/components/ad-click-handoff";
import { themeBootScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext", "cyrillic", "greek"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-grotesk" });

const siteUrl = "https://www.motofull.com.tr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MotoFull — Workshop Management for Motorcycle Service",
    template: "%s | MotoFull",
  },
  description:
    "MotoFull is workshop management software for motorcycle service businesses. Customers, motorcycle history, work orders, inventory, maintenance reminders and AI-assisted diagnosis in one panel. Free 7-day demo.",
  keywords: [
    "motorcycle workshop software",
    "motorcycle service management",
    "workshop management software",
    "work order software",
    "motorcycle garage software",
    "MotoFull",
  ],
  openGraph: {
    type: "website",
    locale: "en",
    url: siteUrl,
    siteName: "MotoFull",
    title: "MotoFull — Workshop Management for Motorcycle Service",
    description:
      "Customers, motorcycle history, work orders, inventory and AI-assisted diagnosis in one panel. Free 7-day demo.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MotoFull — Workshop Management for Motorcycle Service",
    description:
      "Workshop management software for motorcycle service businesses. Start a free 7-day demo.",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MotoFull",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Workshop management software for motorcycle service businesses: work orders, customer management, inventory, AI-assisted diagnosis, multi-location support.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free 7-day demo. No card required.",
  },
  publisher: {
    "@type": "Organization",
    name: "MotoFull",
    url: siteUrl,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = (await headers()).get("x-mf-lang");
  const lang: Lang = isLang(h) ? h : DEFAULT_LANG;
  const dict = await loadDict(lang);
  return (
    <html lang={htmlLang(lang)} className={`light ${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <I18nProvider lang={lang} dict={dict}>
        {children}
        <StorageNotice />
        </I18nProvider>
        <Analytics />
        <GoogleAnalytics />
        <VisitTracker />
        <AdClickHandoff />
      </body>
    </html>
  );
}
