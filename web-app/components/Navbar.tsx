import Link from "next/link";
import { MdDryCleaning } from "react-icons/md";
import {
  getLanguageConfig,
  languages,
  type Language,
  type SiteContent,
} from "@/components/siteContent";

type NavbarProps = {
  brandName: string;
  nav: SiteContent["nav"];
  language: Language;
};

const sectionLinkClass =
  "text-lg font-medium text-slate-800 hover:text-teal-800 underline-offset-4 hover:underline";

export default function Navbar({ brandName, nav, language }: NavbarProps) {
  const homePath = getLanguageConfig(language).path;

  return (
    <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4 min-h-20">
        <Link href={homePath} className="flex min-w-0 items-center gap-2 min-h-11">
          <span className="hidden sm:block bg-teal-700 p-2 rounded-lg shrink-0">
            <MdDryCleaning className="h-6 w-6 text-white" aria-hidden="true" />
          </span>
          <span className="font-bold text-base sm:text-xl text-slate-900 tracking-tight">
            {brandName}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-6">
          <nav className="hidden xl:flex items-center gap-6">
            <a href="#services" className={sectionLinkClass}>
              {nav.services}
            </a>
            <a href="#contact" className={sectionLinkClass}>
              {nav.contact}
            </a>
            <a
              href="#contact"
              className="hidden 2xl:inline-flex min-h-11 items-center rounded-full bg-teal-700 px-5 text-lg font-semibold text-white hover:bg-teal-800"
            >
              {nav.cta}
            </a>
          </nav>

          <nav aria-label={nav.languageLabel}>
            <ul className="grid grid-cols-3 gap-1 rounded-xl border border-slate-300 bg-slate-100 p-1">
              {languages.map((item) => {
                const isActive = item.code === language;
                return (
                  <li key={item.code}>
                    <Link
                      href={item.path}
                      hrefLang={item.htmlLang}
                      lang={item.htmlLang}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 sm:px-3 text-base font-semibold whitespace-nowrap ${
                        isActive
                          ? "bg-teal-700 text-white"
                          : "text-slate-900 hover:bg-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
