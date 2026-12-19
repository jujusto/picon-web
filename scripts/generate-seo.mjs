import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const entry = path.join(root, ".webdev/seo.mjs");
await mkdir(path.dirname(entry), { recursive: true });
await build({
  entryPoints: [path.join(root, "client/src/lib/seo.ts")],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: entry,
});
const seo = await import(pathToFileURL(entry).href);
const documents = {
  "sitemap.xml": seo.generateSitemap(),
  "robots.txt": seo.generateRobots(),
  "manus-routes.json": seo.generateRouteManifest(),
};
for (const [filename, content] of Object.entries(documents)) {
  await writeFile(path.join(root, "client/public", filename), content, "utf8");
  console.log(`Document SEO synchronisé : ${filename}`);
}
