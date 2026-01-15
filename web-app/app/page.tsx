"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import ContactInfo from "@/components/ContactInfo";
import Footer from "@/components/Footer";
import { siteContentByLanguage, type Language } from "@/components/siteContent";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const content = siteContentByLanguage[language];

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        brandName={content.brandName}
        nav={content.nav}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main>
        <Hero {...content.hero} />
        <Services {...content.services} />
        <WhyChooseUs {...content.why} />
        <ContactInfo {...content.contact} />
      </main>
      <Footer brandName={content.brandName} {...content.footer} />
    </div>
  );
}
