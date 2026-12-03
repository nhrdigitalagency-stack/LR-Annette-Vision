import { buildWhatsAppUrl } from '../data/annetteData';

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(
    'Bonjour Annette, je visite votre site LR Annette Vision et je souhaite un conseil personnalisé.'
  );

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Annette Ndanga sur WhatsApp"
        className="group inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#1A6B47] text-white shadow-[0_14px_34px_-8px_rgba(20,34,27,0.45)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#125035] hover:shadow-[0_18px_40px_-8px_rgba(20,34,27,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14221B] sm:h-12 sm:w-auto sm:px-5"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0 fill-current transition-transform duration-200 group-hover:scale-105 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.97.57 3.81 1.56 5.36L2.04 22l4.78-1.51A9.94 9.94 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm5.84 14.11c-.24.69-1.41 1.31-1.95 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.29.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.64-.08.18-.2.74-.86.94-1.16.2-.29.39-.24.66-.15.27.1 1.72.81 2.02.96.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">
          WhatsApp Annette
        </span>
      </a>
    </div>
  );
}
