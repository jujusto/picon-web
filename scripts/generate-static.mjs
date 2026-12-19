import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "dist/public");
const renderEntry = path.join(root, ".webdev/render.mjs");
await mkdir(path.dirname(renderEntry), { recursive: true });
await build({
  entryPoints: [path.join(root, "server/render.tsx")],
  bundle: true,
  platform: "node",
  packages: "external",
  format: "esm",
  jsx: "automatic",
  outfile: renderEntry,
  define: {
    "import.meta.env": JSON.stringify({
      SSR: true,
      PROD: true,
      MODE: "production",
      VITE_WORDPRESS_API_URL: process.env.VITE_WORDPRESS_API_URL || "",
    }),
  },
});
const { renderDocument, getInitialFormats, PUBLIC_PAGES } = await import(
  pathToFileURL(renderEntry).href
);
const template = await readFile(path.join(publicDir, "index.html"), "utf8");
const formats = await getInitialFormats();
for (const page of [...PUBLIC_PAGES, { path: "/404" }]) {
  const filename =
    page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
  const result = renderDocument(template, page.path, formats);
  await writeFile(path.join(publicDir, filename), result.html, "utf8");
  console.log(
    `HTML initial généré : ${page.path} (${result.status}, ${formats.length} formats)`
  );
}
console.log(
  "Distribution Hostinger statique prête dans dist/public ; aucune publication effectuée."
);
