import { useEffect, useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWhatsAppUrl } from '../data/annetteData';

interface FAQItem {
  question: string;
  answer: string;
}

interface JsonLdAnswer {
  text?: string;
}

interface JsonLdQuestion {
  '@type'?: string;
  name?: string;
  acceptedAnswer?: JsonLdAnswer;
}

interface JsonLdNode {
  '@type'?: string;
  mainEntity?: JsonLdQuestion[];
  '@graph'?: JsonLdNode[];
}

function extractFaqFromDocument(): FAQItem[] {
  if (typeof document === 'undefined') return [];

  const scripts = Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
  );

  for (const script of scripts) {
    const raw = script.textContent?.trim();
    if (!raw) continue;

    try {
      const parsed = JSON.parse(raw) as JsonLdNode;
      const nodes: JsonLdNode[] = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      const faqNode = nodes.find((node) => node['@type'] === 'FAQPage');

      if (faqNode && Array.isArray(faqNode.mainEntity)) {
        const items = faqNode.mainEntity
          .filter(
            (item): item is { name: string; acceptedAnswer: { text: string } } =>
              Boolean(item?.name && item?.acceptedAnswer?.text)
          )
          .map((item) => ({
            question: item.name,
            answer: item.acceptedAnswer.text,
          }));

        if (items.length > 0) return items;
      }
    } catch {
      // Ignore malformed JSON-LD script blocks
    }
  }

  return [];
}

export function FAQSection() {
  const [faqItems, setFaqItems] = useState<FAQItem[]>(() => extractFaqFromDocument());
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    if (faqItems.length === 0) {
      setFaqItems(extractFaqFromDocument());
    }
  }, [faqItems.length]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [openIndex, faqItems.length]);

  if (faqItems.length === 0) {
    return null;
  }

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#1A6B47]/15 bg-[#F6FBF5] py-16 sm:py-24"
    >
      <div data-gsap="reveal" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Questions fréquentes
            </p>
            <h2
              id="faq-heading"
              className="mt-2 text-[clamp(1.7rem,3.2vw,2.4rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Vos repères clairs avant de commander
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46594C] sm:text-base">
              Retrouvez les réponses essentielles sur les tarifs WhatsApp, la création de votre
              compte client LR, les dosages Aloe Vera et les statuts disponibles.
            </p>

            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(
                  'Bonjour Annette, j’ai une question complémentaire sur les produits ou la commande LR.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#125035] sm:w-auto sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Poser une question à Annette</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-8">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-150 ${
                    isOpen
                      ? 'border-[#1A6B47]/35 bg-white shadow-[0_10px_30px_-16px_rgba(26,107,71,0.16)]'
                      : 'border-[#1A6B47]/15 bg-white/90 hover:border-[#1A6B47]/30'
                  }`}
                >
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(index)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1A6B47] sm:px-6"
                    >
                      <span className="min-w-0 text-sm font-semibold leading-snug text-[#14221B] sm:text-base">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? 'border-[#1A6B47] bg-[#1A6B47] text-white'
                            : 'border-[#1A6B47]/20 bg-[#EFF7EE] text-[#1A6B47]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="border-t border-[#1A6B47]/10 px-5 pb-5 pt-3.5 sm:px-6"
                  >
                    <p className="text-sm leading-relaxed text-[#46594C]">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
