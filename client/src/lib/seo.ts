export const PUBLIC_ORIGIN = "https://photopicon.com";
export const SHARE_IMAGE = `${PUBLIC_ORIGIN}/media/picon-galerie-memoire_28c00c18.webp`;

export type PageSeo = {
  path: string;
  label: string;
  title: string;
  description: string;
  noindex?: boolean;
};

export const PUBLIC_PAGES: PageSeo[] = [
  {
    path: "/",
    label: "Accueil",
    title: "Impression photo au Togo | PICON",
    description:
      "Préparez vos tirages photo au Togo avec PICON. Découvrez les formats, les tarifs et l’application Android pour commander vos souvenirs sur papier.",
  },
  {
    path: "/tirage-photo-togo",
    label: "Tirage photo au Togo",
    title: "Tirage photo au Togo : votre laboratoire à Lomé | PICON",
    description:
      "Découvrez le tirage photo PICON à Lomé : impressions sur papier, choix de formats et commande depuis votre téléphone. Modalités de livraison dans l’app.",
  },
  {
    path: "/tarifs-formats-photo",
    label: "Formats et tarifs",
    title: "Tarifs et formats de tirage photo en FCFA au Togo | PICON",
    description:
      "Comparez les 11 formats de tirage photo PICON, du 9 × 13 au 50 × 60 cm, avec leurs prix en FCFA. Cadres, livraison et options à vérifier dans l’application.",
  },
  {
    path: "/application-impression-photo",
    label: "L’application PICON",
    title: "Imprimer ses photos avec l’application Android PICON",
    description:
      "Imprimez vos photos depuis votre téléphone avec PICON au Togo : galerie, formats, quantités et recadrage. Découvrez le parcours et l’app sur Google Play.",
  },
  {
    path: "/politique-de-confidentialite",
    label: "Politique de confidentialité",
    title: "Politique de confidentialité — impression photo | PICON",
    description:
      "Consultez la politique de confidentialité PICON : photos transmises, données de commande, paiements, conservation et demandes relatives à vos données.",
  },
  {
    path: "/cgu-cgv",
    label: "CGU et CGV",
    title: "Conditions d’utilisation et de vente — tirage photo | PICON",
    description:
      "Retrouvez les conditions PICON pour l’utilisation de l’application et les commandes de tirages photo : prix, paiement, délais, livraison et réclamations.",
  },
];

export const LANDING_PAGES = PUBLIC_PAGES.slice(1, 4);
export const NOT_FOUND_SEO: PageSeo = {
  path: "/404",
  label: "Page introuvable",
  title: "Page introuvable | PICON",
  description:
    "Cette page n’existe pas. Retrouvez le laboratoire photo PICON, les tarifs des tirages et l’application officielle depuis l’accueil.",
  noindex: true,
};

export function normalizePagePath(path: string): string {
  return path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
}

export function getPageSeo(path: string): PageSeo {
  const normalized = normalizePagePath(path);
  return PUBLIC_PAGES.find(page => page.path === normalized) ?? NOT_FOUND_SEO;
}

export function structuredData(page: PageSeo): Record<string, unknown> | null {
  if (page.noindex) return null;
  const canonical = PUBLIC_ORIGIN + page.path;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": `${PUBLIC_ORIGIN}/#organization`,
      name: "PICON",
      url: `${PUBLIC_ORIGIN}/`,
      logo: `${PUBLIC_ORIGIN}/media/pro_df9fdac2.png`,
      email: "infos@photopicon.com",
      sameAs: ["https://www.instagram.com/photo.picon/"],
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: "fr-TG",
      publisher: { "@id": `${PUBLIC_ORIGIN}/#organization` },
    },
  ];
  if (page.path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: `${PUBLIC_ORIGIN}/`,
        },
        { "@type": "ListItem", position: 2, name: page.label, item: canonical },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
