import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ContactInfo from "@/components/ContactInfo";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { isLanguage, siteContentByLanguage } from "@/components/siteContent";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const content = siteContentByLanguage[lang];

  return (
    <div className="min-h-screen bg-white pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-0">
      <Navbar brandName={content.brandName} nav={content.nav} language={lang} />
      <main>
        <Hero hero={content.hero} actions={content.actions} contact={content.contact} />
        <Services {...content.services} />
        <ContactInfo {...content.contact} whatsappMessage={content.actions.whatsappMessage} />
      </main>
      <Footer brandName={content.brandName} {...content.footer} />
      <MobileActionBar actions={content.actions} label={content.nav.contact} />
    </div>
  );
}
