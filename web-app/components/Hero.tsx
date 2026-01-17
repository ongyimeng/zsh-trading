"use client";

type HeroProps = {
  title: string;
  highlight: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
};

export default function Hero({
  title,
  highlight,
  description,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="relative bg-slate-50 py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl text-center mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
            {title} <br />
            <span className="text-teal-600">{highlight}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-teal-600 text-white px-8 py-3.5 rounded-full text-lg font-semibold hover:bg-teal-700 transition-all shadow-md hover:shadow-lg"
            >
              {primaryCta}
            </a>
            <a 
              href="#services" 
              className="bg-white text-slate-700 border border-slate-200 px-8 py-3.5 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all"
            >
              {secondaryCta}
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
    </section>
  );
}
