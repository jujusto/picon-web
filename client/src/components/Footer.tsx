import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { PiconLogo } from "./PiconLogo";

const photoLinks = [
  { href: "/tirage-photo-togo", label: "Tirage photo au Togo" },
  { href: "/tarifs-formats-photo", label: "Formats et tarifs" },
  { href: "/application-impression-photo", label: "L’application PICON" },
  { href: "/#why-picon", label: "Le laboratoire à Lomé" },
];
const usefulLinks = [
  { href: "/#process", label: "Comment ça marche" },
  { href: "/#contact", label: "FAQ et contact" },
  { href: "/cgu-cgv", label: "CGU et CGV" },
  { href: "/politique-de-confidentialite", label: "Confidentialité" },
];

export function Footer() {
  return (
    <footer className="footer-theme pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          <div className="lg:col-span-3 space-y-5">
            <PiconLogo size="lg" withTagline={false} />
            <p className="text-xs text-white/75 leading-relaxed max-w-xs">
              Votre laboratoire photo à Lomé, dans votre poche. Choisissez les
              souvenirs que vous aurez envie de garder sur papier.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/photo.picon/"
                aria-label="PICON sur Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/share/1EyFKXP6T8/"
                aria-label="PICON sur Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>
          <nav aria-label="Nos pages photo" className="lg:col-span-3 space-y-4">
            <h2 className="text-base text-[#F4B942]">Vos photos sur papier</h2>
            <ul className="space-y-3 text-sm text-white/80">
              {photoLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav
            aria-label="Informations utiles"
            className="lg:col-span-2 space-y-4"
          >
            <h2 className="text-base text-[#F4B942]">Informations utiles</h2>
            <ul className="space-y-3 text-sm text-white/80">
              {usefulLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-base text-[#F4B942]">
              Un projet, une question ?
            </h2>
            <p className="text-xs text-white/75 leading-relaxed">
              Pour un conseil sur un format ou votre commande, contactez
              l’équipe PICON.
            </p>
            <div className="space-y-3 text-xs text-white/80">
              <p className="flex gap-2">
                <MapPin size={16} className="shrink-0 text-[#F4B942]" />
                Quartier Kodjoviopé, Lomé, Togo
              </p>
              <p className="flex gap-2">
                <Phone size={16} className="shrink-0 text-[#F4B942]" />
                <span>
                  <a href="tel:+22872683032" className="hover:underline">
                    +228 72 68 30 32
                  </a>
                  <br />
                  <a href="tel:+22898526226" className="hover:underline">
                    +228 98 52 62 26
                  </a>
                </span>
              </p>
              <p className="flex gap-2">
                <Mail size={16} className="shrink-0 text-[#F4B942]" />
                <a
                  href="mailto:infos@photopicon.com"
                  className="hover:underline"
                >
                  infos@photopicon.com
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} PICON — Laboratoire DIGITAL. Tous
            droits réservés.
          </p>
          <a href="/" className="hover:text-white">
            Laboratoire photo au Togo
          </a>
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 h-1.5 flex"
        aria-hidden="true"
      >
        <div className="flex-1 bg-[#1AB5A3]" />
        <div className="flex-1 bg-[#F5D33E]" />
        <div className="flex-1 bg-[#E63946]" />
        <div className="flex-1 bg-[#7C4DBC]" />
        <div className="flex-1 bg-[#4A5DB8]" />
      </div>
    </footer>
  );
}
