export const PUBLIC_ORIGIN = "https://photopicon.com";

export type ShareImage = {
  path: string;
  alt: string;
  width: number;
  height: number;
  type: string;
};

export const SHARE_IMAGES = {
  home: {
    path: "/media/picon-partage-accueil-v1.jpg",
    alt: "Galerie de portraits et souvenirs imprimés PICON au Togo",
    width: 1200,
    height: 630,
    type: "image/jpeg",
  },
  prints: {
    path: "/media/picon-partage-tirages-v1.jpg",
    alt: "Inspection d’un tirage photo au laboratoire PICON",
    width: 1200,
    height: 630,
    type: "image/jpeg",
  },
  prices: {
    path: "/media/picon-partage-formats-v1.jpg",
    alt: "Tirages papier de photos de famille et de paysages du Togo",
    width: 1200,
    height: 630,
    type: "image/jpeg",
  },
  app: {
    path: "/media/picon-partage-application-v1.jpg",
    alt: "Sélection des photos depuis la galerie dans l’application PICON",
    width: 1200,
    height: 630,
    type: "image/jpeg",
  },
} satisfies Record<string, ShareImage>;

export type PageSeo = {
  path: string;
  label: string;
  title: string;
  description: string;
  image?: ShareImage;
  noindex?: boolean;
};

export const PUBLIC_PAGES: PageSeo[] = [
  {
    path: "/",
    label: "Accueil",
    title: "Laboratoire photo à Lomé : tirages au Togo | PICON",
    description:
      "PICON, laboratoire photo à Lomé au Togo : découvrez les tirages papier, les formats et tarifs en FCFA, puis commandez avec notre application Android.",
    image: SHARE_IMAGES.home,
  },
  {
    path: "/tirage-photo-togo",
    label: "Tirage photo au Togo",
    title: "Tirage photo au Togo : votre laboratoire à Lomé | PICON",
    description:
      "Découvrez le tirage photo PICON à Lomé : impressions sur papier, choix de formats et commande depuis votre téléphone. Modalités de livraison dans l’app.",
    image: SHARE_IMAGES.prints,
  },
  {
    path: "/tarifs-formats-photo",
    label: "Formats et tarifs",
    title: "Tarifs et formats de tirage photo en FCFA au Togo | PICON",
    description:
      "Comparez les 11 formats de tirage photo PICON, du 9 × 13 au 50 × 60 cm, avec leurs prix en FCFA. Cadres, livraison et options à vérifier dans l’application.",
    image: SHARE_IMAGES.prices,
  },
  {
    path: "/application-impression-photo",
    label: "L’application PICON",
    title: "Application PICON : impression photo sur Android au Togo",
    description:
      "Imprimez vos photos depuis votre téléphone avec PICON au Togo : galerie, formats, quantités et recadrage. Découvrez le parcours et l’app sur Google Play.",
    image: SHARE_IMAGES.app,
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

export function getCanonicalUrl(page: PageSeo): string | null {
  return page.noindex ? null : PUBLIC_ORIGIN + page.path;
}

export type SeoMetaTag = {
  attribute: "name" | "property";
  key: string;
  content: string;
};

// La réponse HTML et la navigation React utilisent exactement les mêmes tags.
export function getPageMetaTags(page: PageSeo): SeoMetaTag[] {
  const image = page.image ?? SHARE_IMAGES.home;
  const imageUrl = PUBLIC_ORIGIN + image.path;
  const named = (key: string, content: string): SeoMetaTag => ({
    attribute: "name",
    key,
    content,
  });
  const property = (key: string, content: string): SeoMetaTag => ({
    attribute: "property",
    key,
    content,
  });
  const tags = [
    named("description", page.description),
    named(
      "robots",
      page.noindex ? "noindex,follow" : "index,follow,max-image-preview:large"
    ),
    property("og:title", page.title),
    property("og:description", page.description),
    property("og:type", "website"),
    property("og:site_name", "PICON"),
    property("og:locale", "fr_TG"),
    property("og:image", imageUrl),
    property("og:image:secure_url", imageUrl),
    property("og:image:type", image.type),
    property("og:image:width", String(image.width)),
    property("og:image:height", String(image.height)),
    property("og:image:alt", image.alt),
    named("twitter:card", "summary_large_image"),
    named("twitter:title", page.title),
    named("twitter:description", page.description),
    named("twitter:image", imageUrl),
    named("twitter:image:alt", image.alt),
  ];
  const canonical = getCanonicalUrl(page);
  if (canonical) tags.push(property("og:url", canonical));
  return tags;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generateSitemap(): string {
  const urls = PUBLIC_PAGES.filter(page => !page.noindex).map(
    page => `  <url><loc>${escapeXml(PUBLIC_ORIGIN + page.path)}</loc></url>`
  );
  // Pas de dates lastmod artificielles : une compilation n’est pas une modification éditoriale.
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

export function generateRobots(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /__manus__/",
    "",
    `Sitemap: ${PUBLIC_ORIGIN}/sitemap.xml`,
    "",
  ].join("\n");
}

export function generateRouteManifest(): string {
  return (
    JSON.stringify(
      {
        routes: PUBLIC_PAGES.filter(page => !page.noindex).map(page => ({
          path: page.path,
          title: page.title,
        })),
      },
      null,
      2
    ) + "\n"
  );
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
