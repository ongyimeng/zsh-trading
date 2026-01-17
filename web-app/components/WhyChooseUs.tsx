"use client";

import { MapPin, Clock, Heart, type LucideIcon } from "lucide-react";
import { type HighlightKey } from "@/components/siteContent";

type Highlight = {
  key: HighlightKey;
  title: string;
  description: string;
};

type WhyChooseUsProps = {
  title: string;
  description: string;
  highlights: Highlight[];
  cardTitle: string;
  cardDescription: string;
};

const highlightIcons: Record<HighlightKey, LucideIcon> = {
  location: MapPin,
  care: Heart,
  turnaround: Clock,
};

export default function WhyChooseUs({
  title,
  description,
  highlights,
  cardTitle,
  cardDescription,
}: WhyChooseUsProps) {
  return (
    <section id="why-us" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              {title}
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {description}
            </p>
            
            <div className="space-y-6">
              {highlights.map((item) => {
                const Icon = highlightIcons[item.key];
                return (
                  <div key={item.key} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                        <Icon size={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-white p-8 shadow-xl border border-slate-100 flex flex-col justify-center items-center text-center">
               {/* Abstract visual representation instead of a stock photo to keep it clean/no-assets needed */}
               <div className="w-full h-full rounded-xl bg-slate-50 border border-slate-100 overflow-hidden relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-blue-50/50 pattern-grid-lg opacity-20"></div>
                  <div className="text-center p-6">
                    <h4 className="text-2xl font-bold text-slate-800 mb-2">{cardTitle}</h4>
                    <p className="text-slate-500">{cardDescription}</p>
                  </div>
               </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-400 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
