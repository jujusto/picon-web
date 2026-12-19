import type { ReactNode } from "react";
import { ArrowRight, ChevronRight, Mail } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PlayStoreButton } from "./PlayStoreButton";
import { LANDING_PAGES } from "@/lib/seo";

type PageLayoutProps = {
  path: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  phone?: boolean;
  children: ReactNode;
  faqs: { question: string; answer: string }[];
};

export function SeoSection({
  number,
  title,
  children,
  id,
}: {
  number: string;
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="seo-section">
      <div className="seo-section-heading">
        <span className="seo-section-number" aria-hidden="true">
          {number}
        </span>
        <h2>{title}</h2>
      </div>
      <div className="seo-section-body">{children}</div>
    </section>
  );
}

export function SeoPageLayout({
  path,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  imageCaption,
  phone,
  children,
  faqs,
}: PageLayoutProps) {
  const page = LANDING_PAGES.find(item => item.path === path)!;
  return (
    <div className="seo-page min-h-screen">
      <a href="#contenu" className="seo-skip-link">
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu">
        <div className="seo-wrap">
          <nav aria-label="Fil d’Ariane" className="seo-breadcrumb">
            <a href="/">Accueil</a>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{page.label}</span>
          </nav>
          <header className="seo-hero">
            <div className="seo-hero-copy">
              <p className="seo-eyebrow">
                <span aria-hidden="true" />
                {eyebrow}
              </p>
              <h1>{title}</h1>
              <p className="seo-intro">{intro}</p>
              <div className="seo-hero-actions">
                <PlayStoreButton
                  variant="dark"
                  label="Télécharger PICON sur Android"
                  size="lg"
                />
                <a href="#en-detail" className="seo-text-link">
                  Explorer cette page{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="seo-note">
                Le site vous informe. Vos commandes se font dans l’application.
              </p>
            </div>
            <figure
              className={
                phone ? "seo-hero-figure seo-phone-figure" : "seo-hero-figure"
              }
            >
              <div className="seo-image-mat">
                <img
                  src={image}
                  alt={imageAlt}
                  width={phone ? 1080 : 1200}
                  height={phone ? 1920 : 900}
                  fetchPriority="high"
                  className={phone ? "seo-phone-image" : "seo-hero-image"}
                />
              </div>
              <figcaption>
                <span aria-hidden="true">PICON / </span>
                {imageCaption}
              </figcaption>
            </figure>
          </header>
          <nav className="seo-page-nav" aria-label="Nos pages photo">
            {LANDING_PAGES.map((item, index) => (
              <a
                key={item.path}
                href={item.path}
                aria-current={item.path === path ? "page" : undefined}
              >
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div id="en-detail" className="seo-editorial">
            {children}
          </div>
          <section className="seo-faq" aria-labelledby="questions-title">
            <p className="seo-eyebrow">Avant de vous lancer</p>
            <h2 id="questions-title">Vos questions, simplement.</h2>
            <div>
              {faqs.map(({ question, answer }) => (
                <details key={question}>
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <aside className="seo-next" aria-labelledby="suite-title">
            <div>
              <p className="seo-eyebrow">De l’écran au papier</p>
              <h2 id="suite-title">
                Le prochain souvenir à imprimer est déjà dans votre téléphone.
              </h2>
              <p>
                Retrouvez les formats, les options et le récapitulatif de votre
                commande dans PICON.
              </p>
            </div>
            <div className="seo-next-actions">
              <PlayStoreButton
                variant="dark"
                label="Ouvrir Google Play"
                size="lg"
              />
              <a href="mailto:infos@photopicon.com" className="seo-text-link">
                <Mail size={16} aria-hidden="true" />
                Une question ? Écrivez-nous
              </a>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function SeoPageLinks() {
  return (
    <section
      className="bg-[#FAFAF7] text-[#1A1A1A] py-16 border-t border-[#E5E5E5]"
      aria-labelledby="explore-photo-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-widest text-[#0A3D91] mb-3">
          Pour préparer vos tirages
        </p>
        <h2 id="explore-photo-title" className="text-3xl sm:text-4xl mb-8">
          Du choix de la photo au souvenir sur papier.
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {LANDING_PAGES.map((page, index) => (
            <a
              key={page.path}
              href={page.path}
              className="group p-6 rounded-2xl border border-[#E5E5E5] bg-white transition-colors hover:border-[#1AB5A3]"
            >
              <span className="text-xs text-[#666666]">0{index + 1}</span>
              <h3 className="text-xl mt-4 mb-3">{page.label}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                {
                  [
                    "Découvrez le laboratoire à Lomé et le service de tirage photo PICON au Togo.",
                    "Comparez les dimensions, les prix en FCFA et les options de cadres.",
                    "Suivez le parcours pour imprimer vos photos depuis votre téléphone Android.",
                  ][index]
                }
              </p>
              <span className="flex items-center gap-2 mt-5 text-sm font-semibold text-[#0A3D91]">
                Découvrir <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
