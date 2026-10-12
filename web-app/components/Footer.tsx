import type { SiteContent } from "@/components/siteContent";

type FooterProps = SiteContent["footer"] & {
  brandName: string;
};

export default function Footer({ brandName, tagline, copyright, builtBy }: FooterProps) {
  return (
    <footer className="bg-slate-100 border-t border-slate-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-slate-900 text-xl">{brandName}</p>
          <p className="text-slate-800 text-lg mt-1">{tagline}</p>
        </div>
        <div className="text-slate-800 text-base text-center md:text-right">
          <p>
            &copy; {new Date().getFullYear()} {brandName}. {copyright}
          </p>
          <p className="mt-1">
            <a
              href={builtBy.url}
              className="underline underline-offset-4 hover:text-teal-800"
              target="_blank"
              rel="noreferrer"
            >
              {builtBy.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
