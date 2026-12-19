import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { renderDocument, PUBLIC_PAGES } from "../server/render";
import { DEFAULT_FORMATS, formatXof } from "../client/src/lib/formats";
import {
  LANDING_PAGES,
  PUBLIC_ORIGIN,
  getPageSeo,
} from "../client/src/lib/seo";

const template = readFileSync(
  new URL("../client/index.html", import.meta.url),
  "utf8"
);

function titleText(html: string) {
  return html.match(/<title>(.*?)<\/title>/)?.[1];
}

describe("Pages publiques rendues sans JavaScript", () => {
  for (const page of PUBLIC_PAGES) {
    it(`${page.path} livre son contenu, ses métadonnées et son canonical`, () => {
      const { html, status } = renderDocument(template, page.path);
      expect(status).toBe(200);
      expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
      expect((html.match(/<title>/g) || []).length).toBe(1);
      expect(html).toContain(
        `<link rel="canonical" href="${PUBLIC_ORIGIN + page.path}"`
      );
      expect(html).toContain(
        `<meta property="og:url" content="${PUBLIC_ORIGIN + page.path}"`
      );
      expect(html).toContain(
        'name="twitter:card" content="summary_large_image"'
      );
      expect(html).toContain('name="robots" content="index,follow"');
      expect(html).not.toContain('<div id="root"></div>');
      expect(html).not.toContain("<!--picon-head-->");
      expect(html).not.toContain("Something went wrong");
      expect(html).not.toContain("127.0.0.1");
      expect(html).not.toContain("localhost");
    });
  }

  it("donne un titre unique à chaque page publique", () => {
    const titles = PUBLIC_PAGES.map(page =>
      titleText(renderDocument(template, page.path).html)
    );
    expect(new Set(titles).size).toBe(PUBLIC_PAGES.length);
  });

  it("contient les réponses FAQ et les liens vers les deux autres pages dans chaque page SEO", () => {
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

  it("retourne un 404 sans canonical vers l’accueil pour une page inconnue", () => {
    const { html, status } = renderDocument(template, "/page-qui-nexiste-pas");
    expect(status).toBe(404);
    expect(html).toContain("Cette page n’existe pas.");
    expect(html).toContain('name="robots" content="noindex,follow"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('property="og:url"');
    expect(getPageSeo("/page-qui-nexiste-pas").noindex).toBe(true);
  });

  it("le sitemap et le manifeste correspondent exactement aux routes indexables", () => {
    const sitemap = readFileSync(
      new URL("../client/public/sitemap.xml", import.meta.url),
      "utf8"
    );
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g)).map(
      match => match[1]
    );
    expect(new Set(urls)).toEqual(
      new Set(PUBLIC_PAGES.map(page => PUBLIC_ORIGIN + page.path))
    );
    const manifest = JSON.parse(
      readFileSync(
        new URL("../client/public/manus-routes.json", import.meta.url),
        "utf8"
      )
    );
    expect(
      new Set(manifest.routes.map((route: { path: string }) => route.path))
    ).toEqual(new Set(PUBLIC_PAGES.map(page => page.path)));
  });
});
