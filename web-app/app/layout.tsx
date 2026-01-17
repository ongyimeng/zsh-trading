import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteContentByLanguage } from "@/components/siteContent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zsh-trading.vercel.app"),
  title: "Zhen Soon Heng Trading | Dry Cleaning & Clothing Services in Jurong East",
  description:
    "Dry wash, washing, alterations, curtains, custom-made clothes, and negative ion fibre clothing in Jurong East, Singapore.",
  keywords: [
    "Jurong East dry cleaning",
    "Jurong East laundry",
    "curtain cleaning Singapore",
    "clothing alterations Jurong East",
    "custom made clothes Singapore",
    "negative ion fibre clothing",
    "Zhen Soon Heng Trading",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zhen Soon Heng Trading | Dry Cleaning & Clothing Services in Jurong East",
    description:
      "Dry wash, washing, alterations, curtains, custom-made clothes, and negative ion fibre clothing in Jurong East, Singapore.",
    locale: "en_SG",
    type: "website",
    images: [
      {
        url: "/images/owner-at-work.png",
        width: 800,
        height: 600,
        alt: "Mr Toh at Zhen Soon Heng Trading - Dry Cleaning in Jurong East",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zhen Soon Heng Trading | Dry Cleaning & Clothing Services in Jurong East",
    description:
      "Dry wash, washing, alterations, curtains, custom-made clothes, and negative ion fibre clothing in Jurong East, Singapore.",
    images: ["/images/owner-at-work.png"],
  },
  other: {
    "geo.region": "SG",
    "geo.placename": "Jurong East, Singapore",
    "geo.position": "1.341681;103.741783",
    "ICBM": "1.341681, 103.741783",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const business = siteContentByLanguage.en;
  const contact = business.contact;

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    name: business.brandName,
    description: metadata.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.addressLines.join(", "),
      addressLocality: "Jurong East",
      addressRegion: "Singapore",
      postalCode: "600245",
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

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans text-slate-900`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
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
