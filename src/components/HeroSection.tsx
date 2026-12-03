import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  ANNETTE_PORTRAITS,
  BRAND_CONFIG,
  HERO_PRODUCT_SLIDES,
  buildWhatsAppUrl,
} from '../data/annetteData';
import { SafeImage } from './SafeImage';

const HERO_PILLARS = [
  {
    index: '01',
    title: 'Produits authentiques LR',
    detail: 'Gels à boire Aloe Vera, Zeitgard Pro, Body Mission et soins Aloe Via.',
  },
  {
    index: '02',
    title: 'Conseil humain direct',
    detail: 'Annette vous guide personnellement sur WhatsApp avant tout achat.',
  },
  {
    index: '03',
    title: 'Commande sur boutique LR',
    detail: 'Créez votre compte client sur la boutique officielle pour commander et suivre vos colis.',
  },
  {
    index: '04',
    title: 'Tarifs & disponibilités',
    detail: 'Prix exacts et coffrets du moment confirmés par message avec Annette.',
  },
];

export function HeroSection() {
  const [activeProductSlide, setActiveProductSlide] = useState(0);
  const [activePortrait, setActivePortrait] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const productTimer = window.setInterval(() => {
      setActiveProductSlide((prev) => (prev + 1) % HERO_PRODUCT_SLIDES.length);
    }, 3200);

    const portraitTimer = window.setInterval(() => {
      setActivePortrait((prev) => (prev + 1) % ANNETTE_PORTRAITS.length);
    }, 2000);

    return () => {
      window.clearInterval(productTimer);
      window.clearInterval(portraitTimer);
    };
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-animate', {
          y: 20,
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

  const currentSlide = HERO_PRODUCT_SLIDES[activeProductSlide];
  const currentPortrait = ANNETTE_PORTRAITS[activePortrait];

  const whatsappConsultUrl = buildWhatsAppUrl(
    'Bonjour Annette, je souhaite un conseil personnalisé pour choisir mes produits LR Health & Beauty.'
  );

  return (
    <section
      id="accueil"
      ref={heroRef}
      className="border-b border-[#1A6B47]/15 bg-gradient-to-br from-[#E2F2DF] via-[#EFF7EE] to-[#D6EAD2] text-[#14221B]"
    >
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (Bright light Aloe green readability + Annette 2s portrait badge) */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
            <div>
              {/* Annette Advisor Portrait Badge (2s alternating portrait) */}
              <div className="hero-animate inline-flex max-w-full items-center gap-3.5 rounded-2xl border border-[#1A6B47]/18 bg-white/95 px-3.5 py-2.5 shadow-[0_8px_24px_-12px_rgba(20,34,27,0.1)]">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#1A6B47]/15 bg-[#E1EFE0]">
                  <SafeImage
                    src={currentPortrait.image}
                    alt={currentPortrait.alt}
                    loading="eager"
                    fallbackTitle={BRAND_CONFIG.advisorName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-[#1A6B47]">
                    {BRAND_CONFIG.advisorName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#46594C]">
                    {BRAND_CONFIG.role}
                  </p>
                </div>
              </div>

              <h1
                className="hero-animate mt-6 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-tight text-[#14221B]"
                style={{ textWrap: 'balance' }}
              >
                La beauté commence par le bien-être.
              </h1>

              <p className="hero-animate mt-4 max-w-xl text-base leading-relaxed text-[#46594C] sm:text-[17px]">
                {BRAND_CONFIG.mottoSecondary} Découvrez les gammes officielles LR Health &amp; Beauty
                sélectionnées par Annette : gels à boire Aloe Vera, technologie Zeitgard Pro,
                programme Body Mission et soins quotidiens Aloe Via.
              </p>
            </div>

            <div className="hero-animate mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#1A6B47] px-5 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#125035] sm:w-auto sm:px-6 sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Demander un conseil sur WhatsApp</span>
              </a>

              <a
                href="#catalogue"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#1A6B47]/25 bg-white px-5 py-3.5 text-center text-sm font-semibold text-[#14221B] transition-colors duration-150 hover:border-[#1A6B47]/50 hover:bg-[#DCEFD9] sm:w-auto sm:whitespace-nowrap"
              >
                <span>Découvrir les produits</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#46594C]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Luminous Showcase of Annette with Real LR Products */}
          <div className="hero-animate flex min-w-0 flex-col justify-between rounded-[28px] border border-[#1A6B47]/15 bg-white p-3.5 shadow-[0_18px_48px_-16px_rgba(20,34,27,0.12)] sm:p-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A6B47]">
                {currentSlide.badge}
              </span>
              <a
                href={buildWhatsAppUrl(currentSlide.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14221B] underline decoration-[#1A6B47]/50 underline-offset-4 hover:text-[#1A6B47]"
              >
                Prix sur WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="aspect-[5/4] w-full overflow-hidden rounded-[20px] border border-[#1A6B47]/10 bg-[#F6FBF5]">
              <SafeImage
                src={currentSlide.image}
                alt={currentSlide.alt}
                loading="eager"
                fallbackTitle={currentSlide.title}
                className="h-full w-full object-contain p-1.5"
              />
            </div>

            <div className="mt-3.5 px-1">
              <h2 className="text-base font-semibold text-[#14221B] sm:text-lg">
                {currentSlide.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#46594C] sm:text-sm">
                {currentSlide.description}
              </p>

              <div
                className="mt-3.5 flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Gammes phares LR en vedette"
              >
                {HERO_PRODUCT_SLIDES.map((slide, idx) => {
                  const active = idx === activeProductSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveProductSlide(idx)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#14221B] text-white'
                          : 'border border-[#1A6B47]/15 bg-[#EFF7EE] text-[#46594C] hover:bg-[#DCEFD9] hover:text-[#14221B]'
                      }`}
                    >
                      {slide.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column bright rounded pillar strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {HERO_PILLARS.map((item) => (
            <div
              key={item.index}
              className="hero-animate flex min-w-0 flex-col rounded-2xl border border-[#1A6B47]/15 bg-white/95 p-5 shadow-[0_6px_24px_-12px_rgba(20,34,27,0.08)]"
            >
              <span className="text-xs font-semibold tabular-nums text-[#B69249]">{item.index}</span>
              <h2 className="mt-1.5 text-base font-semibold text-[#14221B]">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#46594C]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
