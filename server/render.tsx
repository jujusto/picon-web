import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "../client/src/App";
import { fetchPiconFormats, type PiconFormat } from "../client/src/lib/cms";
import { DEFAULT_FORMATS } from "../client/src/lib/formats";
import {
  PUBLIC_PAGES,
  PUBLIC_ORIGIN,
  SHARE_IMAGE,
  getPageSeo,
  structuredData,
} from "../client/src/lib/seo";

export { PUBLIC_PAGES };

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function getInitialFormats(): Promise<PiconFormat[]> {
  try {
    const formats = await fetchPiconFormats();
    if (formats.length) return formats;
  } catch (error) {
    console.warn(
      "Catalogue CMS indisponible : utilisation de la grille locale publiée.",
      error instanceof Error ? error.message : String(error)
    );
  }
  return DEFAULT_FORMATS;
}

export function renderDocument(
  template: string,
  path: string,
  formats = DEFAULT_FORMATS
) {
  const page = getPageSeo(path);
  const body = renderToString(
    <Router ssrPath={path}>
      <App initialFormats={formats} />
    </Router>
  );
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? "noindex,follow" : "index,follow"}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="PICON" />',
    '<meta property="og:locale" content="fr_TG" />',
    `<meta property="og:image" content="${SHARE_IMAGE}" />`,
    '<meta property="og:image:alt" content="Galerie de portraits et souvenirs imprimés PICON" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${SHARE_IMAGE}" />`,
  ];
  if (!page.noindex) {
    tags.push(`<link rel="canonical" href="${PUBLIC_ORIGIN + page.path}" />`);
    tags.push(
      `<meta property="og:url" content="${PUBLIC_ORIGIN + page.path}" />`
    );
  }
  const schema = structuredData(page);
  if (schema)
    tags.push(
      `<script type="application/ld+json" id="picon-structured-data">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`
    );
  if (
    !template.includes("<!--picon-head-->") ||
    !template.includes('<div id="root"></div>')
  ) {
    throw new Error(
      "Les points d’injection HTML PICON sont absents du template."
    );
  }
  const snapshot = `<script type="application/json" id="picon-format-snapshot">${JSON.stringify(formats).replace(/</g, "\\u003c")}</script>`;
  const html = template
    .replace("<!--picon-head-->", tags.join("\n    "))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace("</body>", `${snapshot}\n  </body>`);
  return { html, status: page.noindex ? 404 : 200 };
}
