import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { RITUAL_TABS, buildWhatsAppUrl } from '../data/annetteData';
import { SafeImage } from './SafeImage';

export function RitualsSection() {
  const [activeId, setActiveId] = useState(RITUAL_TABS[0].id);
  const current = RITUAL_TABS.find((t) => t.id === activeId) || RITUAL_TABS[0];

  return (
    <section id="routines" className="border-b border-[#14221B]/10 bg-white py-16 sm:py-24">
      <div data-gsap="reveal" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
            Focus gammes phares
          </p>
          <h2
            className="mt-2 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
            style={{ textWrap: 'balance' }}
          >
            Comprendre chaque rituel en détail
          </h2>
        </div>

        {/* Interactive Tab Bar */}
        <div
          className="mt-8 flex flex-wrap gap-2 border-b border-[#14221B]/10 pb-5"
          role="tablist"
          aria-label="Gammes phares LR"
        >
          {RITUAL_TABS.map((tab) => {
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(tab.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:text-sm sm:whitespace-nowrap ${
                  active
                    ? 'bg-[#1A6B47] text-white shadow-sm'
                    : 'border border-[#14221B]/12 bg-[#F8F7F4] text-[#526058] hover:text-[#14221B] hover:bg-[#EFECE6]'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div
          role="tabpanel"
          className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <div className="h-full overflow-hidden rounded-[28px] border border-[#14221B]/10 bg-[#F8F7F4]">
              <SafeImage
                src={current.image}
                alt={current.title}
                fallbackTitle={current.tabLabel}
                className={`aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[340px] ${
                  current.id === 'mind-master-ritual' ? 'object-contain p-6 max-h-[420px]' : 'object-cover'
                }`}
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-[28px] border border-[#14221B]/10 bg-[#F8F7F4]/65 p-5 sm:p-8 lg:col-span-7">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B69249]">
                {current.kicker}
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-tight text-[#14221B] sm:text-[26px]">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#526058] sm:text-base">{current.summary}</p>

              <dl className="mt-6 divide-y divide-[#14221B]/10 border-y border-[#14221B]/10">
                {current.details.map((item) => (
                  <div key={item.label} className="grid min-w-0 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="min-w-0 text-sm font-semibold text-[#14221B] sm:col-span-5">{item.label}</dt>
                    <dd className="min-w-0 text-sm text-[#526058] sm:col-span-7">{item.text}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-[#526058]">{current.note}</p>
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(current.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#125035] sm:w-auto sm:px-6 sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{current.ctaText}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
