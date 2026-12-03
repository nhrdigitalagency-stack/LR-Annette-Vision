import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Quote } from 'lucide-react';
import { TESTIMONIALS, buildWhatsAppUrl } from '../data/annetteData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const syncLayout = () => {
      const nextCount = media.matches ? 2 : 1;
      setVisibleCount(nextCount);
      setActiveIndex((prev) => {
        const max = Math.max(0, TESTIMONIALS.length - nextCount);
        return Math.min(prev, max);
      });
    };

    syncLayout();
    media.addEventListener('change', syncLayout);
    return () => media.removeEventListener('change', syncLayout);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || isPaused || maxIndex === 0) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const slidePercent = (100 / visibleCount) * activeIndex;
  const pageDots = Array.from({ length: maxIndex + 1 }, (_, i) => i);

  return (
    <section
      id="temoignages"
      aria-labelledby="testimonials-heading"
      className="border-b border-[#1A6B47]/15 bg-[#E1EFE0]/65 py-16 sm:py-24"
    >
      <div
        data-gsap="reveal"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Retours d’expérience
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Ce que les personnes accompagnées apprécient au quotidien
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46594C] sm:text-base">
              Écoute directe sur WhatsApp, clarté des explications et suivi adapté à chaque rythme de
              vie.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <span className="mr-1 text-xs font-medium tabular-nums text-[#46594C]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(maxIndex + 1).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Afficher le témoignage précédent"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1A6B47]/20 bg-white text-[#14221B] transition-colors hover:border-[#1A6B47] hover:bg-[#DCEFD9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A6B47]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Afficher le témoignage suivant"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1A6B47]/20 bg-white text-[#14221B] transition-colors hover:border-[#1A6B47] hover:bg-[#DCEFD9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A6B47]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div
          className="mt-10 overflow-hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Témoignages clients LR Annette Vision"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
          }}
        >
          <div
            className="-mx-2.5 flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{ transform: `translate3d(-${slidePercent}%, 0, 0)` }}
          >
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={item.id}
                className="w-full min-w-0 shrink-0 px-2.5 md:w-1/2"
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} sur ${TESTIMONIALS.length}`}
              >
                <article className="flex h-full min-w-0 flex-col justify-between rounded-[26px] border border-[#1A6B47]/15 bg-white p-6 shadow-[0_12px_34px_-16px_rgba(20,34,27,0.1)] sm:p-8">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <p className="min-w-0 truncate text-xs font-medium text-[#1A6B47]">
                        <span>{item.productRange}</span>
                        <span className="mx-1.5 text-[#46594C]/50" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#46594C]">{item.highlightOutcome}</span>
                      </p>
                      <Quote
                        className="h-5 w-5 shrink-0 text-[#B69249]"
                        aria-hidden="true"
                      />
                    </div>

                    <blockquote className="mt-5 text-sm leading-relaxed text-[#14221B] sm:text-base">
                      « {item.quote} »
                    </blockquote>
                  </div>

                  <footer className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#1A6B47]/12 pt-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#14221B]">
                        {item.authorName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#46594C]">
                        {item.profileLabel}
                      </p>
                    </div>
                  </footer>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Controls + Transparent Note + Direct CTA */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Pagination du carrousel">
              {pageDots.map((dotIndex) => {
                const isActive = dotIndex === activeIndex;
                return (
                  <button
                    key={dotIndex}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Aller à la diapositive ${dotIndex + 1}`}
                    onClick={() => setActiveIndex(dotIndex)}
                    className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A6B47] ${
                      isActive ? 'w-8 bg-[#1A6B47]' : 'w-2.5 bg-[#1A6B47]/25 hover:bg-[#1A6B47]/50'
                    }`}
                  />
                );
              })}
            </div>
            <p className="text-xs text-[#46594C]">
              Exemples illustratifs — à remplacer par vos avis clients vérifiés.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Bonjour Annette, je souhaite moi aussi être conseillé(e) pour choisir ma routine LR.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#1A6B47]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#14221B] transition-colors hover:bg-[#DCEFD9] sm:w-auto sm:whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#1A6B47]" aria-hidden="true" />
            <span>Échanger avec Annette</span>
          </a>
        </div>
      </div>
    </section>
  );
}
