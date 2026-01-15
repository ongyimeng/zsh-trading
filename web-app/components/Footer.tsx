"use client";

type FooterProps = {
  brandName: string;
  tagline: string;
  copyright: string;
};

export default function Footer({ brandName, tagline, copyright }: FooterProps) {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-slate-900 text-lg">{brandName}</p>
          <p className="text-slate-500 text-sm mt-1">{tagline}</p>
        </div>
        <div className="text-slate-500 text-sm text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} {brandName}. {copyright}</p>
        </div>
      </div>
    </footer>
  );
}
