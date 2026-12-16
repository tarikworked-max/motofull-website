import type { Metadata } from "next";
import { DemoProvider } from "@/components/demo-modal";
import { Navbar } from "@/components/navbar";
import { DriverDownload, DriverFeatures, DriverHero, DriverShowcase, DriverStickyCTA } from "@/components/driver";
import { Footer } from "@/components/contact-footer";
import { ScrollProgress } from "@/components/ui";

export const metadata: Metadata = {
  title: "MotoFull Driver — Free app for motorcycle riders",
  description:
    "Maintenance reminders, documents, expenses, an AI assistant, workshop finder and SOS road help for your motorcycle. Free on iPhone and Android.",
  alternates: { canonical: "/driver" },
  openGraph: {
    title: "MotoFull Driver — Free app for motorcycle riders",
    description: "Your motorcycle, in your pocket. Free on the App Store and Google Play.",
    url: "/driver",
  },
};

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
