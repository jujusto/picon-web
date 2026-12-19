import { useState, useEffect } from "react";
import { PiconLogo } from "./PiconLogo";
import { PlayStoreButton } from "./PlayStoreButton";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

interface NavbarProps {
  onOpenApp?: () => void;
}

const navigation = [
  { href: "/tirage-photo-togo", label: "Tirages photo" },
  { href: "/tarifs-formats-photo", label: "Formats & tarifs" },
  { href: "/application-impression-photo", label: "L’application" },
  { href: "/#why-picon", label: "Le laboratoire" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar({ onOpenApp }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 navbar-theme backdrop-blur-xl border-b py-3 ${scrolled ? "shadow-lg" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center group shrink-0"
            aria-label="PICON, accueil"
          >
            <PiconLogo
              size="md"
              withTagline={false}
              theme="dark"
              className="transition-transform group-hover:scale-[1.02]"
            />
          </a>
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium navbar-link"
          >
            {navigation.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="navbar-link-item transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Passer en mode clair"
                  : "Passer en mode sombre"
              }
              className="p-2 rounded-lg border navbar-toggle-btn transition-all"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            {onOpenApp && (
              <button
                onClick={onOpenApp}
                className="text-xs font-semibold navbar-link hover:underline"
              >
                Voir l’app
              </button>
            )}
            <PlayStoreButton size="sm" label="Google Play" variant="dark" />
          </div>
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Basculer le thème"
              className="p-2 rounded-lg border navbar-toggle-btn transition-all"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border navbar-toggle-btn"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-b px-4 pt-4 pb-6 mt-3 space-y-3 navbar-mobile-menu"
        >
          <nav
            aria-label="Navigation mobile"
            className="flex flex-col space-y-2 text-base font-medium navbar-link"
          >
            {navigation.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md navbar-link-item"
              >
                {label}
              </a>
            ))}
            <a
              href="/#process"
              className="px-3 py-2 rounded-md navbar-link-item"
            >
              Comment ça marche
            </a>
          </nav>
          <div className="pt-3 border-t navbar-border">
            <PlayStoreButton
              size="md"
              label="Télécharger l’application PICON"
              variant="dark"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
