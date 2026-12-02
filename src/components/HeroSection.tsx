import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  ANNETTE_PORTRAITS,
  BRAND_CONFIG,
  buildWhatsAppUrl,
} from '../data/annetteData';

const HERO_PILLARS = [
  {
    index: '01',
    title: 'Écoute humaine',
    detail: 'Comprendre vos habitudes avant toute recommandation.',
  },
  {
    index: '02',
    title: 'Sans compte ni panier',
    detail: 'Tarifs et disponibilités confirmés directement sur WhatsApp.',
  },
  {
    index: '03',
    title: 'Routines simples',
    detail: 'Aloe Vera, soins visage Zeitgard, nutrition et parfums.',
  },
  {
    index: '04',
    title: 'Boutique officielle LR',
    detail: 'Accès direct au catalogue complet en ligne.',
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % ANNETTE_PORTRAITS.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-animate', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const whatsappConsultUrl = buildWhatsAppUrl(
    'Bonjour Annette, je souhaite un conseil personnalisé pour choisir ma routine bien-être LR.'
  );

  return (
    <section
      id="accueil"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#14221B]/15 bg-black text-white"
    >
      {/* Background 2s Slideshow of Annette's owner portraits */}
      <div className="pointer-events-none absolute inset-0 bg-black" aria-hidden="true">
        {ANNETTE_PORTRAITS.map((portrait, index) => {
          const isActive = index === activeSlide;
          return (
            <img
              key={portrait.id}
              src={portrait.image}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              className={`absolute inset-y-0 right-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-in-out md:w-[58%] lg:w-[48%] ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

        {/* Semi-transparent black overlay layer above background images */}
        <div className="absolute inset-0 bg-black/58 md:bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 md:bg-gradient-to-r md:from-black md:via-black/75 md:to-black/35" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
        <div className="max-w-3xl">
          <p className="hero-animate text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C685]">
            {BRAND_CONFIG.advisorName} · {BRAND_CONFIG.role}
          </p>

          <h1
            className="hero-animate mt-4 text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            La beauté commence par le bien-être.
          </h1>

          <p className="hero-animate mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-[17px]">
            {BRAND_CONFIG.mottoSecondary} Annette vous accompagne avec simplicité et bienveillance
            pour composer une routine adaptée à votre rythme : Aloe Vera à boire, soins Zeitgard,
            équilibre Body Mission et parfums LR Health &amp; Beauty.
          </p>

          <div className="hero-animate mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={whatsappConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#1A6B47] px-5 py-3.5 text-center text-sm font-semibold text-white shadow-md transition-colors duration-150 hover:bg-[#158454] sm:w-auto sm:px-6 sm:whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Demander un conseil sur WhatsApp</span>
            </a>

            <a
              href="#catalogue"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-black/40 px-5 py-3.5 text-center text-sm font-semibold text-white transition-colors duration-150 hover:border-white/55 hover:bg-black/60 sm:w-auto sm:whitespace-nowrap"
            >
              <span>Explorer la sélection</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/85" aria-hidden="true" />
            </a>
          </div>

          {/* Slide switcher for Annette's portrait background */}
          <div
            className="hero-animate mt-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Portraits d’Annette Ndanga en arrière-plan"
          >
            {ANNETTE_PORTRAITS.map((portrait, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={portrait.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSlide(idx)}
                  className={`inline-flex min-h-[34px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#14221B]'
                      : 'border border-white/25 bg-black/45 text-white/80 hover:border-white/45 hover:text-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active ? 'bg-[#1A6B47]' : 'bg-white/50'
                    }`}
                    aria-hidden="true"
                  />
                  {portrait.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-width 4-column rounded pillar strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {HERO_PILLARS.map((item) => (
            <div
              key={item.index}
              className="hero-animate flex flex-col rounded-2xl border border-white/15 bg-black/55 p-5 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.5)]"
            >
              <span className="text-xs font-semibold tabular-nums text-[#E3C685]">{item.index}</span>
              <h2 className="mt-1.5 text-base font-semibold text-white">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
