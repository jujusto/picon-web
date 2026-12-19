import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "../client/src/App";
import { fetchPiconFormats, type PiconFormat } from "../client/src/lib/cms";
import { DEFAULT_FORMATS } from "../client/src/lib/formats";
import {
  getCanonicalUrl,
  getPageMetaTags,
  getPageSeo,
  normalizePagePath,
  structuredData,
} from "../client/src/lib/seo";

export { PUBLIC_PAGES } from "../client/src/lib/seo";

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
  const normalized = normalizePagePath(path);
  const page = getPageSeo(normalized);
  const body = renderToString(
    <Router ssrPath={normalized}>
      <App initialFormats={formats} />
    </Router>
  );
  const tags = [
    `<title>${escape(page.title)}</title>`,
    ...getPageMetaTags(page).map(
      tag =>
        `<meta ${tag.attribute}="${escape(tag.key)}" content="${escape(tag.content)}" />`
    ),
  ];
  const canonical = getCanonicalUrl(page);
  if (canonical)
    tags.push(`<link rel="canonical" href="${escape(canonical)}" />`);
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
