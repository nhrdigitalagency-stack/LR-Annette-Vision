import { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, RotateCcw } from 'lucide-react';
import { PRODUCTS, buildWhatsAppUrl, type ProductItem } from '../data/annetteData';
import { SafeImage } from './SafeImage';

type NeedId = 'vitalite' | 'mobilite' | 'peau' | 'equilibre' | 'parfum';
type PaceId = 'essentiel' | 'complet';

const NEEDS: { id: NeedId; label: string; detail: string }[] = [
  { id: 'vitalite', label: 'Énergie & Vitalité', detail: 'Soutenir les journées denses et le tonus quotidien' },
  { id: 'mobilite', label: 'Confort & Mobilité', detail: 'Accompagner votre aisance physique au quotidien' },
  { id: 'peau', label: 'Soin du visage & Peau', detail: 'Nettoyage doux, hydratation et technologie Zeitgard' },
  { id: 'equilibre', label: 'Équilibre & Nutrition', detail: 'Structurer une routine alimentaire réaliste' },
  { id: 'parfum', label: 'Parfum & Signature', detail: 'Trouver une fragrance adaptée à vos goûts' },
];

const PACES: { id: PaceId; label: string; detail: string }[] = [
  { id: 'essentiel', label: 'Geste simple (1 à 2 produits)', detail: 'Une base claire et facile à tenir chaque matin' },
  { id: 'complet', label: 'Routine complète', detail: 'Associer soin ciblé et accompagnement global' },
];

const RECOMMENDATION_MAP: Record<NeedId, Record<PaceId, string[]>> = {
  vitalite: {
    essentiel: ['aloe-miel', 'mind-master-gold'],
    complet: ['aloe-sivera', 'mind-master-gold', 'aloe-peche'],
  },
  mobilite: {
    essentiel: ['aloe-freedom'],
    complet: ['aloe-freedom', 'aloe-sivera', 'body-mission'],
  },
  peau: {
    essentiel: ['aloe-via-soins', 'zeitgard-soins'],
    complet: ['zeitgard-soins', 'zeitgard-nano-gold', 'aloe-via-soins'],
  },
  equilibre: {
    essentiel: ['aloe-peche', 'body-mission'],
    complet: ['body-mission', 'aloe-peche', 'mind-master-gold'],
  },
  parfum: {
    essentiel: ['parfums-be', 'glorious-elixir-women'],
    complet: ['parfums-be', 'parfum-famous', 'parfum-glorious'],
  },
};

interface RoutineFinderProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function RoutineFinder({ onSelectProduct }: RoutineFinderProps) {
  const [selectedNeed, setSelectedNeed] = useState<NeedId>('vitalite');
  const [selectedPace, setSelectedPace] = useState<PaceId>('essentiel');

  const recommendedProducts = useMemo(() => {
    const ids = RECOMMENDATION_MAP[selectedNeed][selectedPace];
    return ids
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((item): item is ProductItem => Boolean(item));
  }, [selectedNeed, selectedPace]);

  const activeNeedObj = NEEDS.find((n) => n.id === selectedNeed)!;
  const activePaceObj = PACES.find((p) => p.id === selectedPace)!;

  const customWhatsAppUrl = buildWhatsAppUrl(
    `Bonjour Annette, j’ai utilisé votre guide interactif sur le site.\n` +
      `• Priorité : ${activeNeedObj.label}\n` +
      `• Format souhaité : ${activePaceObj.label}\n` +
      `• Sélection suggérée : ${recommendedProducts.map((p) => p.name).join(', ')}\n` +
      `Pouvez-vous me conseiller et m’indiquer les tarifs ?`
  );

  const handleReset = () => {
    setSelectedNeed('vitalite');
    setSelectedPace('essentiel');
  };

  return (
    <section id="diagnostic" className="border-b border-[#14221B]/10 bg-[#EFECE6]/55 py-16 sm:py-24">
      <div data-gsap="reveal" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Orientation personnalisée
            </p>
            <h2
              className="mt-2 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Composez votre point de départ en deux étapes
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-full border border-[#14221B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#14221B] transition-colors hover:bg-[#EFECE6] whitespace-nowrap sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Réinitialiser
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526058]">
                01. Votre priorité du moment
              </p>
              <div className="mt-3 grid gap-2.5" role="radiogroup" aria-label="Priorité du moment">
                {NEEDS.map((need) => {
                  const active = selectedNeed === need.id;
                  return (
                    <button
                      key={need.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedNeed(need.id)}
                      className={`flex w-full min-w-0 flex-col rounded-2xl border px-4 py-3.5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#14221B] bg-[#14221B] text-white shadow-sm'
                          : 'border-[#14221B]/12 bg-white text-[#14221B] hover:border-[#14221B]/30'
                      }`}
                    >
                      <span className="text-sm font-semibold">{need.label}</span>
                      <span className={`mt-0.5 text-xs ${active ? 'text-white/80' : 'text-[#526058]'}`}>
                        {need.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526058]">
                02. Rythme souhaité
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1" role="radiogroup" aria-label="Rythme souhaité">
                {PACES.map((pace) => {
                  const active = selectedPace === pace.id;
                  return (
                    <button
                      key={pace.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedPace(pace.id)}
                      className={`flex w-full min-w-0 flex-col rounded-2xl border px-4 py-3.5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#1A6B47] bg-[#1A6B47] text-white shadow-sm'
                          : 'border-[#14221B]/12 bg-white text-[#14221B] hover:border-[#14221B]/30'
                      }`}
                    >
                      <span className="text-sm font-semibold">{pace.label}</span>
                      <span className={`mt-0.5 text-xs ${active ? 'text-white/85' : 'text-[#526058]'}`}>
                        {pace.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dynamic Recommendations Column */}
          <div className="flex min-w-0 flex-col justify-between rounded-[28px] border border-[#14221B]/12 bg-white p-5 shadow-[0_12px_36px_-16px_rgba(20,34,27,0.08)] sm:p-8 lg:col-span-7">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#14221B]/10 pb-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1A6B47]">
                    Sélection suggérée
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#14221B] sm:text-2xl">
                    {activeNeedObj.label} — {activePaceObj.label}
                  </h3>
                </div>
                <span className="text-xs font-medium tabular-nums text-[#526058]">
                  {recommendedProducts.length} produit{recommendedProducts.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#14221B]/10">
                {recommendedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-[#14221B]/10 bg-[#F8F7F4] sm:h-24 sm:w-28">
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className={`h-full w-full ${
                          product.imageAspect === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                        }`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#526058]">
                        {product.categoryLabel} <span aria-hidden="true">·</span> {product.focusTag}
                      </p>
                      <h4 className="mt-0.5 text-lg font-semibold text-[#14221B]">
                        {product.name}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-sm text-[#526058]">{product.shortPurpose}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#14221B]/15 bg-[#F8F7F4] px-4 py-2 text-xs font-semibold text-[#14221B] transition-colors hover:bg-[#EFECE6] sm:w-auto sm:whitespace-nowrap"
                    >
                      Détails
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#14221B]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-[#526058]">
                Annette ajuste cette base avec vous selon vos goûts et habitudes avant toute commande.
              </p>
              <a
                href={customWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#125035] sm:w-auto sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Valider cette sélection sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
