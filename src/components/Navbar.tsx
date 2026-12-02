import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/annetteData';

const NAV_LINKS = [
  { href: '#diagnostic', label: 'Diagnostic' },
  { href: '#catalogue', label: 'Catalogue' },
  { href: '#rejoindre', label: 'Rejoindre' },
  { href: '#reseaux', label: 'Réseaux' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const whatsappHero = buildWhatsAppUrl(
    'Bonjour Annette, je souhaite un conseil personnalisé sur les produits LR Health & Beauty.'
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-2.5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/85 px-3.5 py-2.5 shadow-[0_10px_32px_-10px_rgba(20,34,27,0.18)] backdrop-blur-xl sm:px-5 lg:gap-8 lg:rounded-full lg:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#accueil"
          className="min-w-0 truncate text-base font-semibold tracking-tight text-[#14221B] sm:text-lg lg:text-xl whitespace-nowrap shrink-0"
        >
          {BRAND_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links (Desktop lg+) */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#526058] transition-colors duration-150 hover:text-[#14221B] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + Responsive Drawer Trigger (Mobile & Tablet) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappHero}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#1A6B47] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#125035] lg:px-5 lg:py-2.5 lg:text-sm whitespace-nowrap shrink-0"
          >
            Contacter Annette
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#14221B]/12 bg-white/85 text-[#14221B] transition-colors hover:bg-[#EFECE6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Glass Navigation Drawer (Mobile & Tablet < 1024px) */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Menu mobile et tablette"
          className="mx-auto mt-2 max-h-[calc(100dvh-5.25rem)] max-w-7xl overflow-y-auto rounded-3xl border border-white/80 bg-white/90 p-4 shadow-[0_18px_40px_-12px_rgba(20,34,27,0.16)] backdrop-blur-xl lg:hidden"
        >
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-medium text-[#14221B] transition-colors hover:bg-[#14221B]/5 sm:text-base"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[#14221B]/10 pt-3 sm:hidden">
            <a
              href={whatsappHero}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1A6B47] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#125035]"
            >
              Contacter Annette sur WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
