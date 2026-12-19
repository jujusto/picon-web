import { createRoot } from "react-dom/client";
import App from "./App";
import type { PiconFormat } from "./lib/cms";
import "./index.css";
import "./seo.css";

let initialFormats: PiconFormat[] | undefined;
try {
  const snapshot = document.getElementById(
    "picon-format-snapshot"
  )?.textContent;
  if (snapshot) initialFormats = JSON.parse(snapshot) as PiconFormat[];
} catch {
  // Le catalogue local reste le repli si le snapshot n’est pas disponible.
}

// Le HTML est déjà complet avant le chargement de JavaScript.
// React prend le relais pour la navigation, le thème et les données du CMS.
createRoot(document.getElementById("root")!).render(
  <App initialFormats={initialFormats} />
);
