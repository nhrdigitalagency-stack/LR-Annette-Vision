import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CatalogSection } from './components/CatalogSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FAQSection } from './components/FAQSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessAndPartnerSection } from './components/ProcessAndPartnerSection';
import { RitualsSection } from './components/RitualsSection';
import { RoutineFinder } from './components/RoutineFinder';
import { SocialHubSection } from './components/SocialHubSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { ProductItem } from './data/annetteData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const appRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  useEffect(() => {
    const root = appRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const revealBlocks = gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]');
        revealBlocks.forEach((block) => {
          gsap.from(block, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          });
        });

        const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]');
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
          if (!items.length) return;
          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      mm.revert();
    };
  }, []);

  return (
    <div ref={appRef} className="min-h-screen w-full overflow-x-clip bg-[#EFF7EE] text-[#14221B]">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#14221B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Navbar />

      <main id="contenu-principal">
        <HeroSection />
        <RoutineFinder onSelectProduct={(product) => setSelectedProduct(product)} />
        <CatalogSection
          selectedProduct={selectedProduct}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
        <RitualsSection />
        <ProcessAndPartnerSection />
        <SocialHubSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactAndFooter />
      </main>

      <FloatingWhatsAppButton />
    </div>
  );
}
