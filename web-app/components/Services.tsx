import {
  Shirt,
  Scissors,
  Droplets,
  PencilRuler,
  Blinds,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ServiceKey, SiteContent } from "@/components/siteContent";

type ServicesProps = SiteContent["services"];

const serviceIcons: Record<ServiceKey, LucideIcon> = {
  dryCleaning: Shirt,
  laundry: Droplets,
  curtains: Blinds,
  negativeIon: Sparkles,
  alterations: Scissors,
  customMade: PencilRuler,
};

export default function Services({ title, items }: ServicesProps) {
  return (
    <section id="services" className="py-16 md:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{title}</h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {items.map((service) => {
            const Icon = serviceIcons[service.key];
            return (
              <li
                key={service.key}
                className="px-5 py-5 md:px-6 rounded-2xl bg-slate-50 border border-slate-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 shrink-0 bg-teal-700 rounded-xl flex items-center justify-center text-white">
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                </div>
                <p className="text-lg text-slate-800 leading-relaxed">{service.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
