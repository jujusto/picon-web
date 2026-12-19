import { useEffect } from "react";
import { useLocation } from "wouter";
import {
  getCanonicalUrl,
  getPageMetaTags,
  getPageSeo,
  structuredData,
} from "@/lib/seo";

export function PageMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const page = getPageSeo(location);
    document.title = page.title;
    document.documentElement.lang = "fr";
    for (const tag of getPageMetaTags(page)) {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${tag.attribute}="${tag.key}"]`
      );
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(tag.attribute, tag.key);
        document.head.appendChild(element);
      }
      element.content = tag.content;
    }
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    const canonicalUrl = getCanonicalUrl(page);
    if (!canonicalUrl) {
      canonical?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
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
