"use client";

import Link from "next/link";
import { MdDryCleaning } from "react-icons/md";
import { languageOptions, type Language } from "@/components/siteContent";

type NavbarProps = {
  brandName: string;
  nav: {
    services: string;
    whyUs: string;
    contact: string;
    cta: string;
    languageLabel: string;
  };
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export default function Navbar({ brandName, nav, language, onLanguageChange }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-teal-600 p-2 rounded-lg">
                <MdDryCleaning className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">
                {brandName}
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#services"
                className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
              >
                {nav.services}
              </Link>
              <Link
                href="#why-us"
                className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
              >
                {nav.whyUs}
              </Link>
              <Link
                href="#contact"
                className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
              >
                {nav.contact}
              </Link>
              <Link
                href="#contact"
                className="bg-teal-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-colors shadow-sm"
              >
                {nav.cta}
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="language-select"
                className="text-sm text-slate-500 hidden sm:block"
              >
                {nav.languageLabel}
              </label>
              <select
                id="language-select"
                value={language}
                onChange={(event) => onLanguageChange(event.target.value as Language)}
                className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-200"
                aria-label={nav.languageLabel}
              >
                {languageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
