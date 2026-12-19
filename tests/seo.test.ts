import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { renderDocument, PUBLIC_PAGES } from "../server/render";
import { DEFAULT_FORMATS, formatXof } from "../client/src/lib/formats";
import {
  LANDING_PAGES,
  PUBLIC_ORIGIN,
  SHARE_IMAGES,
  generateRobots,
  generateRouteManifest,
  generateSitemap,
  getPageMetaTags,
  getPageSeo,
} from "../client/src/lib/seo";

const template = readFileSync(
  new URL("../client/index.html", import.meta.url),
  "utf8"
);
function titleText(html: string) {
  return html.match(/<title>(.*?)<\/title>/)?.[1];
}
function escaped(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

describe("Pages publiques rendues sans JavaScript", () => {
  for (const page of PUBLIC_PAGES) {
    it(`${page.path} livre son contenu et toutes ses métadonnées de partage`, () => {
      const { html, status } = renderDocument(template, page.path);
      expect(status).toBe(200);
      expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
      expect((html.match(/<title>/g) || []).length).toBe(1);
      expect(titleText(html)).toBe(escaped(page.title));
      expect(html).toContain(
        `<link rel="canonical" href="${PUBLIC_ORIGIN + page.path}"`
      );
      for (const tag of getPageMetaTags(page)) {
        const selector = `<meta ${tag.attribute}="${tag.key}"`;
        expect(html.split(selector).length - 1).toBe(1);
        expect(html).toContain(`${selector} content="${escaped(tag.content)}"`);
      }
      expect(html).toContain(
        'name="twitter:card" content="summary_large_image"'
      );
      expect(html).toContain(
        'name="robots" content="index,follow,max-image-preview:large"'
      );
      expect(html).toContain('property="og:image:width" content="1200"');
      expect(html).toContain('property="og:image:height" content="630"');
      expect(html).toContain('property="og:image:type" content="image/jpeg"');
      expect(html).not.toContain('<div id="root"></div>');
      expect(html).not.toContain("<!--picon-head-->");
      expect(html).not.toContain("Something went wrong");
      expect(html).not.toContain("127.0.0.1");
      expect(html).not.toContain("localhost");
    });
  }

  it("utilise des titres et descriptions distincts et aux longueurs prévues", () => {
    expect(new Set(PUBLIC_PAGES.map(page => page.title)).size).toBe(
      PUBLIC_PAGES.length
    );
    expect(new Set(PUBLIC_PAGES.map(page => page.description)).size).toBe(
      PUBLIC_PAGES.length
    );
    for (const page of PUBLIC_PAGES) {
      expect(page.title.length).toBeGreaterThanOrEqual(30);
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeGreaterThanOrEqual(50);
      expect(page.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("utilise le même contenu et le même canonical avec un slash final ou des paramètres", () => {
    for (const page of LANDING_PAGES) {
      const clean = renderDocument(template, page.path);
      for (const suffix of ["/", "?utm_source=test", "#formats"]) {
        const variant = renderDocument(template, page.path + suffix);
        expect(variant.status).toBe(200);
        expect(variant.html).toBe(clean.html);
        expect(variant.html).not.toContain("Cette page n’existe pas.");
      }
    }
  });

  it("contient les FAQ et le maillage entre les pages de service", () => {
    for (const page of LANDING_PAGES) {
      const { html } = renderDocument(template, page.path);
      expect((html.match(/<details>/g) || []).length).toBe(4);
      expect(html).toContain("com.photopicon.app");
      for (const other of LANDING_PAGES)
        expect(html).toContain(`href="${other.path}"`);
      expect(html).toContain('href="/politique-de-confidentialite"');
    }
  });

  it("affiche tous les formats de la même source et les prix du snapshot CMS", () => {
    const custom = DEFAULT_FORMATS.map(format => ({
      ...format,
      priceXof: format.priceXof + 123,
    }));
    for (const path of ["/", "/tarifs-formats-photo"]) {
      const { html } = renderDocument(template, path, custom);
      for (const item of custom) {
        expect(html).toContain(item.dimensions);
        expect(html).toContain(formatXof(item.priceXof));
      }
      const snapshot = html.match(
        /id="picon-format-snapshot">([\s\S]*?)<\/script>/
      )?.[1];
      expect(JSON.parse(snapshot || "[]")).toEqual(custom);
    }
  });

  it("retourne un 404 noindex sans canonical, og:url ou données structurées", () => {
    for (const path of ["/page-qui-nexiste-pas", "/404", "/404.html"]) {
      const { html, status } = renderDocument(template, path);
      expect(status).toBe(404);
      expect(html).toContain("Cette page n’existe pas.");
      expect(html).toContain('name="robots" content="noindex,follow"');
      expect(html).not.toContain('rel="canonical"');
      expect(html).not.toContain('property="og:url"');
      expect(html).not.toContain('id="picon-structured-data"');
      expect(getPageSeo(path).noindex).toBe(true);
    }
  });

  it("référence des JPEG locaux disponibles pour les quatre aperçus de partage", () => {
    for (const image of Object.values(SHARE_IMAGES)) {
      const bytes = readFileSync(
        new URL(`../client/public${image.path}`, import.meta.url)
      );
      expect(bytes[0]).toBe(0xff);
      expect(bytes[1]).toBe(0xd8);
      expect(bytes.length).toBeLessThan(1024 * 1024);
      expect(image.alt.length).toBeGreaterThan(20);
    }
    expect(
      new Set(PUBLIC_PAGES.slice(0, 4).map(page => page.image?.path)).size
    ).toBe(4);
  });

  it("génère un sitemap exact et un manifeste avec les vrais titres des pages", () => {
    const sitemap = readFileSync(
      new URL("../client/public/sitemap.xml", import.meta.url),
      "utf8"
    );
    expect(sitemap).toBe(generateSitemap());
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g)).map(
      match => match[1]
    );
    expect(urls).toEqual(PUBLIC_PAGES.map(page => PUBLIC_ORIGIN + page.path));
    expect(new Set(urls).size).toBe(PUBLIC_PAGES.length);
    expect(sitemap).not.toContain("404");
    expect(sitemap).not.toContain("lastmod");
    const manifest = readFileSync(
      new URL("../client/public/manus-routes.json", import.meta.url),
      "utf8"
    );
    expect(manifest).toBe(generateRouteManifest());
    expect(JSON.parse(manifest).routes).toEqual(
      PUBLIC_PAGES.map(page => ({ path: page.path, title: page.title }))
    );
  });

  it("autorise les pages publiques et référence le bon sitemap dans robots.txt", () => {
    const robots = readFileSync(
      new URL("../client/public/robots.txt", import.meta.url),
      "utf8"
    );
    expect(robots).toBe(generateRobots());
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Disallow: /api/");
    expect(robots).toContain("Disallow: /__manus__/");
    expect(robots).toContain(`Sitemap: ${PUBLIC_ORIGIN}/sitemap.xml`);
    for (const page of LANDING_PAGES)
      expect(robots).not.toContain(`Disallow: ${page.path}`);
  });
});
