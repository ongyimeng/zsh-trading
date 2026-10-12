import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { primaryPhone, siteContentByLanguage } from "@/components/siteContent";

// not-found pages receive no route params, so the message is shown in all three languages.
const messages = [
  { lang: "en-SG", title: "Page not found", home: "Go to the home page" },
  { lang: "zh-SG", title: "找不到此页面", home: "返回首页" },
  { lang: "ms-SG", title: "Halaman tidak dijumpai", home: "Pergi ke halaman utama" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-300 bg-white p-6 sm:p-8">
        <p className="text-xl font-bold text-slate-900">{siteContentByLanguage.en.brandName}</p>
        <div className="mt-6 space-y-2">
          {messages.map((message) => (
            <h1 key={message.lang} lang={message.lang} className="text-2xl font-bold text-slate-900">
              {message.title}
            </h1>
          ))}
        </div>
        <div className="mt-8 grid gap-3">
          {messages.map((message) => (
            <Link
              key={message.lang}
              href={message.lang === "en-SG" ? "/" : `/${message.lang.slice(0, 2)}`}
              lang={message.lang}
              className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-teal-700 px-5 py-3 text-xl font-semibold text-white hover:bg-teal-800"
            >
              <Home className="h-6 w-6 shrink-0" aria-hidden="true" />
              {message.home}
            </Link>
          ))}
          <a
            href={`tel:${primaryPhone.tel}`}
            className="flex min-h-14 items-center justify-center gap-3 rounded-xl border-2 border-teal-700 bg-white px-5 py-3 text-xl font-semibold text-teal-800 hover:bg-teal-50"
          >
            <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
            {primaryPhone.number}
          </a>
        </div>
      </div>
    </main>
  );
}
