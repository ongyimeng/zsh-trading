import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  addressLines,
  getLanguageConfig,
  isLanguage,
  languages,
  mapsUrl,
  ownerPhoto,
  siteContentByLanguage,
  siteUrl,
  type Language,
} from "@/components/siteContent";
import "../globals.css";

// Unknown languages are rendered on demand so page.tsx can call notFound() and show
// app/[lang]/not-found.tsx; with dynamicParams = false Next serves its unstyled default 404.
export function generateStaticParams() {
  return languages.map((language) => ({ lang: language.code }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the mobile action bar pad itself with env(safe-area-inset-bottom).
  viewportFit: "cover",
};

type LayoutParams = { params: Promise<{ lang: string }> };

function resolveLanguage(lang: string): Language {
  return isLanguage(lang) ? lang : "en";
}

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const language = resolveLanguage((await params).lang);
  const { meta } = siteContentByLanguage[language];
  const config = getLanguageConfig(language);

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    keywords: [
      "Jurong East dry cleaning",
      "Jurong East laundry",
      "curtain cleaning Singapore",
      "clothing alterations Jurong East",
      "custom made clothes Singapore",
      "negative ion fibre clothing",
      "Zhen Soon Heng Trading",
    ],
    alternates: {
      canonical: config.path,
      languages: {
        ...Object.fromEntries(languages.map((item) => [item.htmlLang, item.path])),
        "x-default": "/",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: config.path,
      locale: config.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
    other: {
      "geo.region": "SG",
      "geo.placename": "Jurong East, Singapore",
      "geo.position": "1.343188;103.736786",
      ICBM: "1.343188, 103.736786",
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
}> &
  LayoutParams) {
  const language = resolveLanguage((await params).lang);

  return (
    <html lang={getLanguageConfig(language).htmlLang} className="scroll-smooth motion-reduce:scroll-auto">
      <body className="antialiased font-sans text-slate-900 bg-white">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd()) }}
        />
        <Analytics />
      </body>
    </html>
  );
}

// Built from the English content on every language because the hours helpers parse English labels.
function buildLocalBusinessJsonLd() {
  const business = siteContentByLanguage.en;
  const contact = business.contact;

  return {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    name: business.brandName,
    description: business.meta.description,
    url: siteUrl,
    image: `${siteUrl}${ownerPhoto.src}`,
    hasMap: mapsUrl,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 1.343188,
      longitude: 103.736786,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: addressLines.join(", "),
      addressLocality: "Jurong East",
      addressRegion: "Singapore",
      postalCode: "600253",
      addressCountry: "SG",
    },
    areaServed: "Jurong East, Singapore",
    telephone: contact.phoneNumbers[0]?.tel ?? "",
    availableLanguage: ["English", "Chinese", "Malay"],
    openingHoursSpecification: contact.hours.map((hour) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: inferDaysFromLabel(hour.label),
      opens: parseHour(hour.time, "opens"),
      closes: parseHour(hour.time, "closes"),
    })),
    contactPoint: contact.phoneNumbers.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "customer service",
      areaServed: "SG",
      availableLanguage: ["English", "Chinese", "Malay"],
    })),
    makesOffer: business.services.items.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.description,
      },
    })),
  };
}

// Helpers to keep structured data valid
function inferDaysFromLabel(label: string) {
  if (label.toLowerCase().includes("monday")) return ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  if (label.toLowerCase().includes("saturday")) return "Saturday";
  if (label.toLowerCase().includes("sunday")) return ["Sunday", "PublicHolidays"];
  return "Monday";
}

function parseHour(timeRange: string, which: "opens" | "closes") {
  const parts = timeRange.split("-").map((part) => part.trim());
  const value = which === "opens" ? parts[0] : parts[1] ?? "";
  // Ensure HH:MM 24h format; fall back to empty string if not parseable
  const match = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!match) return "";
  const [, hourStr, minute, meridiem] = match;
  let hour = parseInt(hourStr, 10);
  if (meridiem) {
    const upper = meridiem.toUpperCase();
    if (upper === "PM" && hour !== 12) hour += 12;
    if (upper === "AM" && hour === 12) hour = 0;
  }
  return `${String(hour).padStart(2, "0")}:${minute}`;
}
