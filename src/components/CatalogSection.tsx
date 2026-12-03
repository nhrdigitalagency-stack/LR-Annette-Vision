import { useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MessageCircle, Search, X } from 'lucide-react';
import {
  BRAND_CONFIG,
  CATEGORY_FILTERS,
  PRODUCTS,
  buildWhatsAppUrl,
  type ProductCategory,
  type ProductItem,
} from '../data/annetteData';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  selectedProduct: ProductItem | null;
  onSelectProduct: (product: ProductItem | null) => void;
}

export function CatalogSection({ selectedProduct, onSelectProduct }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProduct) {
        onSelectProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct, onSelectProduct]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS.length };
    for (const product of PRODUCTS) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.shortPurpose.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="catalogue" className="border-b border-[#1A6B47]/15 bg-[#EFF7EE] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-gsap="reveal" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              La sélection LR Annette Vision
            </p>
            <h2
              className="mt-2 text-[clamp(1.7rem,3.3vw,2.6rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Soins, Aloe Vera, nutrition et parfums choisis avec soin
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#46594C]">
              Chaque référence est présentée avec son usage concret. Pour connaître le tarif exact et
              la disponibilité, demandez directement à Annette sur WhatsApp ou accédez à sa boutique LR.
            </p>
          </div>

          <a
            href={BRAND_CONFIG.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 self-start rounded-full border border-[#1A6B47]/25 bg-white px-5 py-2.5 text-center text-sm font-semibold text-[#14221B] transition-colors hover:bg-[#DCEFD9] sm:w-auto sm:whitespace-nowrap lg:self-auto"
          >
            <span>Ouvrir la boutique officielle LR</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#46594C]" aria-hidden="true" />
          </a>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#1A6B47]/15 bg-white/95 p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filtrer le catalogue par catégorie"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[38px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:whitespace-nowrap ${
                    active
                      ? 'bg-[#14221B] text-white'
                      : 'border border-[#1A6B47]/15 bg-[#F6FBF5] text-[#46594C] hover:bg-[#DCEFD9] hover:text-[#14221B]'
                  }`}
                >
                  {cat.label}{' '}
                  <span className={`ml-1 tabular-nums ${active ? 'text-white/75' : 'text-[#46594C]/75'}`}>
                    ({categoryCounts[cat.id] || 0})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Rechercher un produit ou un besoin
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#46594C]"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher (aloe, parfum, zeitgard...)"
              className="min-h-[42px] w-full rounded-full border border-[#1A6B47]/20 bg-[#F6FBF5] pl-10 pr-4 text-sm text-[#14221B] placeholder:text-[#46594C]/70 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-[28px] border border-[#1A6B47]/15 bg-white px-6 py-12 text-center">
            <p className="text-xl font-semibold text-[#14221B]">
              Aucun produit ne correspond à « {searchQuery} »
            </p>
            <p className="mt-2 text-sm text-[#46594C]">
              Annette a accès à l’ensemble du catalogue LR Health &amp; Beauty : écrivez-lui directement ou
              réinitialisez les filtres.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="min-h-[44px] rounded-full border border-[#1A6B47]/20 bg-[#EFF7EE] px-5 py-2.5 text-sm font-semibold text-[#14221B] hover:bg-[#DCEFD9]"
              >
                Afficher toute la sélection
              </button>
              <a
                href={buildWhatsAppUrl(`Bonjour Annette, je recherche un produit LR lié à : ${searchQuery}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1A6B47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#125035]"
              >
                Demander à Annette sur WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div data-gsap="stagger-group" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                data-gsap="stagger-item"
                className="flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#1A6B47]/15 bg-white p-3 shadow-[0_10px_30px_-14px_rgba(20,34,27,0.08)] transition-colors duration-150 hover:border-[#1A6B47]/35"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`Voir la fiche de ${product.name}`}
                  className="aspect-[5/4] w-full overflow-hidden rounded-[18px] border border-[#1A6B47]/10 bg-[#F6FBF5] text-left transition-opacity hover:opacity-95"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackTitle={product.name}
                    className={`h-full w-full ${
                      product.imageAspect === 'contain' ? 'bg-white object-contain p-1.5' : 'object-cover'
                    }`}
                  />
                </button>

                <div className="flex min-w-0 flex-1 flex-col px-2.5 pb-2.5 pt-4 sm:px-3 sm:pb-3">
                  {/* Unboxed inline metadata */}
                  <p className="text-xs font-medium text-[#46594C]">
                    <span>{product.categoryLabel}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{product.focusTag}</span>
                  </p>

                  <h3 className="mt-2 text-lg font-semibold leading-snug text-[#14221B]">
                    {product.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#46594C]">
                    <span className="font-semibold text-[#1A6B47]">À quoi ça sert ? </span>
                    {product.shortPurpose}
                  </p>

                  <p className="mt-3 text-xs font-medium text-[#14221B]/80">
                    {product.highlights.join('  ·  ')}
                  </p>

                  <div className="mt-auto flex flex-col gap-2 pt-5">
                    <a
                      href={buildWhatsAppUrl(product.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#125035]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Prix sur WhatsApp</span>
                    </a>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#1A6B47]/20 bg-[#EFF7EE] px-3 py-2 text-xs font-semibold text-[#14221B] transition-colors hover:bg-[#DCEFD9]"
                      >
                        Fiche &amp; usage
                      </button>

                      <a
                        href={BRAND_CONFIG.shopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-full border border-[#1A6B47]/20 bg-white px-3 py-2 text-xs font-semibold text-[#14221B] transition-colors hover:bg-[#DCEFD9]"
                      >
                        <span>Commander</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#46594C]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Editorial Full Shop Strip */}
        <div
          data-gsap="reveal"
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#1A6B47]/20 bg-[#14221B] p-5 text-white sm:flex-row sm:items-center sm:p-8"
        >
          <div className="min-w-0 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B69249]">
              Catalogue complet LR Health &amp; Beauty
            </p>
            <h3 className="mt-1.5 text-xl font-semibold sm:text-2xl">
              Vous cherchez une autre référence ou toute la collection parfums ?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Cette page présente une sélection guidée. Accédez à l’ensemble des gammes LR sur la boutique
              officielle d’Annette (compte client à créer pour commander) ou demandez-lui un conseil ciblé.
            </p>
          </div>
          <div className="flex w-full shrink-0 sm:w-auto">
            <a
              href={BRAND_CONFIG.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[#14221B] transition-colors hover:bg-[#DCEFD9] sm:w-auto sm:whitespace-nowrap"
            >
              <span>Toute la boutique LR</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14221B]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={() => onSelectProduct(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#1A6B47]/20 bg-white p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1A6B47]/15 pb-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#46594C]">
                  {selectedProduct.categoryLabel} <span aria-hidden="true">·</span>{' '}
                  {selectedProduct.focusTag}
                </p>
                <h3
                  id="product-modal-title"
                  className="mt-1 text-xl font-semibold text-[#14221B] sm:text-2xl"
                >
                  {selectedProduct.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(null)}
                aria-label="Fermer la fiche produit"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1A6B47]/20 text-[#14221B] hover:bg-[#DCEFD9]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-12">
              <div className="min-w-0 overflow-hidden rounded-2xl border border-[#1A6B47]/12 bg-[#F6FBF5] sm:col-span-5">
                <SafeImage
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fallbackTitle={selectedProduct.name}
                  className={`aspect-[4/3] w-full sm:aspect-square ${
                    selectedProduct.imageAspect === 'contain' ? 'bg-white object-contain p-3' : 'object-cover'
                  }`}
                />
              </div>

              <div className="min-w-0 space-y-4 sm:col-span-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1A6B47]">
                    Utilité &amp; bien-être
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#14221B]">
                    {selectedProduct.shortPurpose}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#46594C]">
                    Composition &amp; repères
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#46594C]">
                    {selectedProduct.composition}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#46594C]">
                    Conseil d’utilisation
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#46594C]">
                    {selectedProduct.dosageOrUsage}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#1A6B47]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#46594C]">
                Tarif et disponibilité confirmés sur WhatsApp au {BRAND_CONFIG.phoneDisplay}.
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={BRAND_CONFIG.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#1A6B47]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#14221B] hover:bg-[#DCEFD9] sm:w-auto"
                >
                  <span>Commander en ligne</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(selectedProduct.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#125035] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Prix sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
