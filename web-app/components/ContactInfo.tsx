"use client";

import { useEffect, useRef } from "react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

type ContactInfoProps = {
  title: string;
  subtitle: string;
  infoTitle: string;
  locationLabel: string;
  addressLines: string[];
  ownerLabel: string;
  ownerName: string;
  phoneLabel: string;
  phoneNumbers: {
    label: string;
    number: string;
    tel: string;
  }[];
  whatsappLabel: string;
  whatsappNumber: string;
  whatsappUrl: string;
  primaryPhoneTel: string;
  ctaLabel: string;
  hoursTitle: string;
  hours: {
    label: string;
    time: string;
  }[];
  hoursNote: string;
  directionsLabel: string;
};

export default function ContactInfo({
  title,
  subtitle,
  infoTitle,
  locationLabel,
  addressLines,
  ownerLabel,
  ownerName,
  phoneLabel,
  phoneNumbers,
  whatsappLabel,
  whatsappNumber,
  whatsappUrl,
  primaryPhoneTel,
  ctaLabel,
  hoursTitle,
  hours,
  hoursNote,
  directionsLabel,
}: ContactInfoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2;
    }
  }, []);

  return (
    <section id="contact" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Details */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">{infoTitle}</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-teal-600 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-slate-900">{locationLabel}</h4>
                  {addressLines.map((line) => (
                    <p key={line} className="text-slate-600">
                      {line}
                    </p>
                  ))}
                  <p className="text-slate-600">{ownerLabel} {ownerName}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-teal-600 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-slate-900">{phoneLabel}</h4>
                  {phoneNumbers.map((phone) => (
                    <p key={phone.label} className="text-slate-600">
                      {phone.label}: <a className="underline" href={`tel:${phone.tel}`}>{phone.number}</a>
                    </p>
                  ))}
                  <p className="text-slate-600">
                    {whatsappLabel}: <a className="underline" href={whatsappUrl}>{whatsappNumber}</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a 
                href={`tel:${primaryPhoneTel}`} 
                className="block w-full text-center bg-teal-600 text-white font-semibold py-4 rounded-xl hover:bg-teal-700 transition-colors shadow-sm"
              >
                {ctaLabel}
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
             
             <div className="flex items-center gap-3 mb-8">
               <Clock className="text-amber-400" size={28} />
               <h3 className="text-2xl font-bold">{hoursTitle}</h3>
             </div>

             <div className="space-y-4 relative z-10">
               {hours.map((item) => (
                 <div key={item.label} className="flex justify-between items-center py-3 border-b border-slate-800">
                   <span className="text-slate-300">{item.label}</span>
                   <span className="font-semibold">{item.time}</span>
                 </div>
               ))}
             </div>
             
             <div className="mt-8 text-slate-400 text-sm">
               {hoursNote}
             </div>
          </div>
        </div>

        {/* Directions Video */}
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <Navigation className="text-teal-600" size={24} />
            <h3 className="text-2xl font-bold text-slate-900">{directionsLabel}</h3>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100">
            <video
              ref={videoRef}
              muted
              autoPlay
              loop
              playsInline
              controls
              className="w-full h-auto"
            >
              <source src="/videos/directions.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
