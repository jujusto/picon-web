import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { existsSync } from "node:fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");
  app.use(
    express.static(staticPath, { extensions: ["html"], redirect: false })
  );
  app.get("*", (req, res) => {
    const clean = req.path.replace(/\/+$/, "") || "/";
    if (req.path !== clean && !clean.includes("..")) {
      const known = path.join(staticPath, `${clean.slice(1)}.html`);
      if (existsSync(known)) {
        res.redirect(301, clean);
        return;
      }
    }
    res.status(404).sendFile(path.join(staticPath, "404.html"));
  });
  const port = Number(process.env.PORT || 3000);
  createServer(app).listen(port, "0.0.0.0", () => {
    console.log(`PICON prêt sur le port ${port}`);
  });
}

startServer().catch(console.error);
