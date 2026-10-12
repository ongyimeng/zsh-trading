import Image from "next/image";
import { Clock, MapPin, Footprints } from "lucide-react";
import { externalLinkProps, getContactActions } from "@/components/contactActions";
import {
  addressLines,
  mapsUrl,
  ownerPhoto,
  primaryPhone,
  type SiteContent,
} from "@/components/siteContent";

type HeroProps = {
  hero: SiteContent["hero"];
  actions: SiteContent["actions"];
  contact: SiteContent["contact"];
};

export default function Hero({ hero, actions, contact }: HeroProps) {
  return (
    <section className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            {hero.title}
          </h1>
          <p className="mt-3 text-2xl md:text-3xl font-semibold text-teal-800">{hero.highlight}</p>
          <p className="mt-5 text-lg md:text-xl text-slate-800 leading-relaxed">
            {hero.description}
          </p>

          <div id="hero-actions" className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {getContactActions(actions).map(({ key, label, href, external, Icon, className }) => (
              <a
                key={key}
                href={href}
                {...externalLinkProps(external)}
                className={`flex min-h-14 items-center justify-center gap-3 rounded-xl border-2 px-5 py-3 text-xl font-semibold transition-colors ${className} ${
                  key === "call" ? "sm:col-span-2" : ""
                }`}
              >
                <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>{key === "call" ? `${label} ${primaryPhone.number}` : label}</span>
              </a>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6 space-y-5">
            <div className="flex gap-3">
              <MapPin className="h-6 w-6 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-lg font-bold text-slate-900">{contact.locationLabel}</h2>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-slate-800 underline underline-offset-4 decoration-teal-700 hover:text-teal-800"
                >
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
                <p className="mt-1 text-lg font-semibold text-slate-900">{contact.addressNote}</p>
                <a
                  href="#directions"
                  className="mt-3 flex min-h-11 items-center gap-3 text-lg font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-900"
                >
                  <Footprints className="h-6 w-6 shrink-0" aria-hidden="true" />
                  {hero.directionsLink}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="h-6 w-6 shrink-0 text-teal-700 mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <h2 className="text-lg font-bold text-slate-900">{contact.hoursTitle}</h2>
                <dl className="mt-1 space-y-1 text-lg text-slate-800">
                  {contact.hours.map((item) => (
                    <div key={item.label} className="flex flex-wrap justify-between gap-x-4">
                      <dt>{item.label}</dt>
                      <dd className="font-semibold text-slate-900">{item.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        <figure className="w-full max-w-md mx-auto lg:mr-0">
          <Image
            src={ownerPhoto.src}
            width={ownerPhoto.width}
            height={ownerPhoto.height}
            alt={hero.photoCaption}
            priority
            sizes="(min-width: 480px) 448px, 100vw"
            className="w-full aspect-[4/5] object-cover rounded-2xl border border-slate-200"
          />
          <figcaption className="mt-3 text-center">
            <span className="block text-xl font-bold text-slate-900">{hero.photoTitle}</span>
            <span className="block text-lg text-slate-800">{hero.photoCaption}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
