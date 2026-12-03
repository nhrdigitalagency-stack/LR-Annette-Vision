import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/annetteData';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { href: '#diagnostic', label: 'Diagnostic' },
  { href: '#catalogue', label: 'Catalogue' },
  { href: '#rejoindre', label: 'Rejoindre' },
  { href: '#faq', label: 'FAQ' },
  { href: '#reseaux', label: 'Réseaux' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0 });
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          gsap.set(bar, { scaleX: self.progress });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const whatsappHero = buildWhatsAppUrl(
    'Bonjour Annette, je souhaite un conseil personnalisé sur les produits LR Health & Beauty.'
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Slim GSAP ScrollTrigger Reading Progress Bar */}
      <div
        className="pointer-events-none h-[3px] w-full bg-[#1A6B47]/15"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#1A6B47] via-[#4EA66A] to-[#B69249]"
        />
      </div>

      <div className="px-3 pt-2.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-[#1A6B47]/15 bg-[#F6FBF5]/88 px-3.5 py-2.5 shadow-[0_10px_32px_-10px_rgba(20,34,27,0.16)] backdrop-blur-xl sm:px-5 lg:gap-8 lg:rounded-full lg:px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#accueil"
            className="min-w-0 shrink-0 truncate whitespace-nowrap text-base font-semibold tracking-tight text-[#14221B] sm:text-lg lg:text-xl"
          >
            {BRAND_CONFIG.brandName}
          </a>

          {/* Zone 2: 5 concise single-line navigation links (Desktop lg+) */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-[#46594C] transition-colors duration-150 hover:text-[#14221B] hover:underline hover:underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA + Responsive Drawer Trigger (Mobile & Tablet) */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={whatsappHero}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#1A6B47] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#125035] sm:inline-flex lg:px-5 lg:py-2.5 lg:text-sm"
            >
              Contacter Annette
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1A6B47]/20 bg-white/90 text-[#14221B] transition-colors hover:bg-[#DCEFD9] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Glass Navigation Drawer (Mobile & Tablet < 1024px) */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Menu mobile et tablette"
            className="mx-auto mt-2 max-h-[calc(100dvh-5.5rem)] max-w-7xl overflow-y-auto rounded-3xl border border-[#1A6B47]/18 bg-[#F6FBF5]/95 p-4 shadow-[0_18px_40px_-12px_rgba(20,34,27,0.16)] backdrop-blur-xl lg:hidden"
          >
            <ul className="grid gap-1 sm:grid-cols-2 sm:gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-medium text-[#14221B] transition-colors hover:bg-[#DCEFD9]/60 sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-[#1A6B47]/12 pt-3 sm:hidden">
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
      </div>
    </header>
  );
}
