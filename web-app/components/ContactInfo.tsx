import { MapPin, Phone, Clock, Navigation, User } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import DirectionsVideo from "@/components/DirectionsVideo";
import {
  addressLines,
  mapsUrl,
  getWhatsappUrl,
  whatsappNumber,
  type SiteContent,
} from "@/components/siteContent";

type ContactInfoProps = SiteContent["contact"] & { whatsappMessage: string };

const tappableRowClass =
  "flex min-h-14 flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-slate-300 bg-white px-4 py-2 hover:border-teal-700";

export default function ContactInfo({
  title,
  locationLabel,
  addressNote,
  mapsButton,
  ownerLabel,
  ownerName,
  phoneLabel,
  phoneNumbers,
  whatsappLabel,
  whatsappMessage,
  hoursTitle,
  hours,
  hoursNote,
  directionsLabel,
  playVideo,
  stepsTitle,
  directionsSteps,
}: ContactInfoProps) {
  return (
    <section id="contact" className="py-16 md:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[auto_auto_1fr] gap-6 lg:gap-10">
          <div className="md:col-start-1 md:row-start-1 bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-300 space-y-8 self-start">
            <div>
              <h3 className="flex items-center gap-3 text-2xl font-bold text-slate-900 mb-3">
                <MapPin className="text-teal-700 shrink-0" size={26} aria-hidden="true" />
                {locationLabel}
              </h3>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xl text-slate-900 underline underline-offset-4 decoration-teal-700 hover:text-teal-800"
              >
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
              <p className="mt-2 text-xl font-semibold text-slate-900">{addressNote}</p>
              <a
                id="contact-map-actions"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-14 items-center justify-center gap-3 rounded-xl bg-teal-700 px-5 py-3 text-xl font-semibold text-white hover:bg-teal-800"
              >
                <Navigation className="h-6 w-6 shrink-0" aria-hidden="true" />
                {mapsButton}
              </a>
            </div>

            <p className="flex items-center gap-3 text-xl text-slate-900">
              <User className="text-teal-700 shrink-0" size={26} aria-hidden="true" />
              <span>
                <span className="font-semibold">{ownerLabel}</span> {ownerName}
              </span>
            </p>
          </div>

          <div id="directions" className="md:col-start-2 md:row-start-1 md:row-span-3 scroll-mt-24">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-slate-900 mb-5">
              <Navigation className="text-teal-700 shrink-0" size={26} aria-hidden="true" />
              {directionsLabel}
            </h3>
            <DirectionsVideo playLabel={playVideo} />
            <h4 className="mt-6 mb-3 text-xl font-bold text-slate-900">{stepsTitle}</h4>
            <ol id="directions-steps" className="list-decimal pl-7 space-y-3 text-lg text-slate-800 leading-relaxed marker:font-bold marker:text-teal-800">
              {directionsSteps.map((step) => (
                <li key={step} className="pl-1">{step}</li>
              ))}
            </ol>
          </div>

          <div className="md:col-start-1 md:row-start-2 bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-300 self-start">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-slate-900 mb-3">
              <Phone className="text-teal-700 shrink-0" size={26} aria-hidden="true" />
              {phoneLabel}
            </h3>
            <ul id="contact-actions" className="space-y-3">
              {phoneNumbers.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`} className={tappableRowClass}>
                    <span className="text-lg text-slate-800">{phone.label}</span>
                    <span className="text-2xl font-bold text-teal-800">{phone.number}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsappUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tappableRowClass}
                >
                  <span className="flex items-center gap-2 text-lg text-slate-800">
                    <FaWhatsapp className="h-6 w-6 text-green-700" aria-hidden="true" />
                    {whatsappLabel}
                  </span>
                  <span className="text-2xl font-bold text-green-800">{whatsappNumber}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-start-1 md:row-start-3 bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-300 self-start">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-slate-900 mb-3">
              <Clock className="text-teal-700 shrink-0" size={26} aria-hidden="true" />
              {hoursTitle}
            </h3>
            <dl className="divide-y divide-slate-300">
              {hours.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-4 text-lg"
                >
                  <dt className="text-slate-800">{item.label}</dt>
                  <dd className="font-bold text-slate-900">{item.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-base text-slate-800">{hoursNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
