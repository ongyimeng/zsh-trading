"use client";

import {
  Shirt,
  Scissors,
  Droplets,
  Ruler,
  VenetianMask,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { type ServiceKey } from "@/components/siteContent";

type ServiceItem = {
  key: ServiceKey;
  title: string;
  description: string;
};

type ServicesProps = {
  title: string;
  subtitle: string;
  items: ServiceItem[];
};

const serviceIcons: Record<ServiceKey, LucideIcon> = {
  dryWash: Shirt,
  washing: Droplets,
  curtains: VenetianMask,
  negativeIon: Sparkles,
  amending: Scissors,
  customMade: Ruler,
};

export default function Services({ title, subtitle, items }: ServicesProps) {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((service) => {
            const Icon = serviceIcons[service.key];
            return (
            <div 
              key={service.key} 
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm text-blue-600 group-hover:text-blue-700 group-hover:scale-110 transition-transform">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
