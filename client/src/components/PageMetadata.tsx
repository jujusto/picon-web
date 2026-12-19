import { useEffect } from "react";
import { useLocation } from "wouter";
import {
  getPageSeo,
  PUBLIC_ORIGIN,
  SHARE_IMAGE,
  structuredData,
} from "@/lib/seo";

export function PageMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const page = getPageSeo(location);
    document.title = page.title;
    document.documentElement.lang = "fr";
    const meta = (name: string, content: string, property = false) => {
      const attribute = property ? "property" : "name";
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${name}"]`
      );
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    meta("description", page.description);
    meta("robots", page.noindex ? "noindex,follow" : "index,follow");
    meta("og:title", page.title, true);
    meta("og:description", page.description, true);
    meta("og:type", "website", true);
    meta("og:site_name", "PICON", true);
    meta("og:locale", "fr_TG", true);
    meta("og:image", SHARE_IMAGE, true);
    meta(
      "og:image:alt",
      "Galerie de portraits et souvenirs imprimés PICON",
      true
    );
    meta("twitter:card", "summary_large_image");
    meta("twitter:title", page.title);
    meta("twitter:description", page.description);
    meta("twitter:image", SHARE_IMAGE);
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (page.noindex) {
      canonical?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = PUBLIC_ORIGIN + page.path;
      meta("og:url", PUBLIC_ORIGIN + page.path, true);
    }
    document.getElementById("picon-structured-data")?.remove();
    const data = structuredData(page);
    if (data) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "picon-structured-data";
      script.textContent = JSON.stringify(data).replace(/</g, "\\u003c");
      document.head.appendChild(script);
    }
  }, [location]);
  return null;
}
