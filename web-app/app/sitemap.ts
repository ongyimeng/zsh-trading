import { MetadataRoute } from "next";
import { languages, siteUrl } from "@/components/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = {
    languages: Object.fromEntries(
      languages.map((language) => [language.htmlLang, absoluteUrl(language.path)]),
    ),
  };

  return languages.map((language) => ({
    url: absoluteUrl(language.path),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: language.code === "en" ? 1 : 0.9,
    alternates,
  }));
}

function absoluteUrl(path: string) {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}
