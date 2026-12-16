import type { Metadata } from "next";
import { m } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n-server";
import { DemoProvider } from "@/components/demo-modal";
import { Navbar } from "@/components/navbar";
import { DriverDownload, DriverFeatures, DriverHero, DriverShowcase, DriverStickyCTA } from "@/components/driver";
import { Footer } from "@/components/contact-footer";
import { ScrollProgress } from "@/components/ui";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(
    "/driver",
    m("MotoFull Driver — Free app for motorcycle riders"),
    m("Maintenance reminders, documents, expenses, an AI assistant, workshop finder and SOS road help for your motorcycle. Free on iPhone and Android."),
  );
}

export default function DriverPage() {
  return (
    <DemoProvider>
      <ScrollProgress />
      <Navbar mode="driver" />
      <main>
        <DriverHero />
        <DriverShowcase />
        <DriverFeatures />
        <DriverDownload />
      </main>
      <Footer />
      <DriverStickyCTA />
    </DemoProvider>
  );
}
