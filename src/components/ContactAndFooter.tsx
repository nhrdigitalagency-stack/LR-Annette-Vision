import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  ANNETTE_PORTRAITS,
  BRAND_CONFIG,
  SOCIAL_PROFILES,
  buildWhatsAppUrl,
} from '../data/annetteData';
import { SafeImage } from './SafeImage';
import { SocialLogo } from './SocialLogos';

export function ContactAndFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappReadyUrl, setWhatsappReadyUrl] = useState<string | null>(null);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Veuillez indiquer votre nom.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Veuillez écrire votre question ou préciser votre besoin.');
      return;
    }

    const text =
      `Bonjour Annette,\n` +
      `• Nom : ${name.trim()}\n` +
      `• E-mail : ${email.trim()}\n` +
      `• Sujet / Produit : ${topic.trim() || 'Conseil personnalisé'}\n` +
      `• Message : ${message.trim()}`;

    const url = buildWhatsAppUrl(text);
    setWhatsappReadyUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section id="contact" className="bg-[#E1EFE0]/70 py-16 sm:py-24">
        <div data-gsap="reveal" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
                Contact direct
              </p>
              <h2
                className="mt-2 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
                style={{ textWrap: 'balance' }}
              >
                Restons en contact
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#46594C]">
                Choisissez le canal qui vous convient le mieux. Vous recevez toujours une réponse
                humaine, directe et sans pression.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border border-[#1A6B47]/15 bg-white px-4 py-4 transition-colors hover:border-[#1A6B47] hover:text-[#1A6B47] sm:px-5"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#1A6B47]" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs text-[#46594C]">Téléphone</span>
                      <span className="block truncate text-sm font-semibold tabular-nums text-[#14221B]">
                        {BRAND_CONFIG.phoneDisplay}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#46594C]" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Bonjour Annette, j’ai une question concernant vos produits LR.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border border-[#1A6B47]/15 bg-white px-4 py-4 transition-colors hover:border-[#1A6B47] hover:text-[#1A6B47] sm:px-5"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#1A6B47]" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs text-[#46594C]">WhatsApp</span>
                      <span className="block text-sm font-semibold text-[#14221B]">
                        Discuter maintenant avec Annette
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#46594C]" aria-hidden="true" />
                </a>

                <a
                  href={BRAND_CONFIG.emailHref}
                  className="flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border border-[#1A6B47]/15 bg-white px-4 py-4 transition-colors hover:border-[#1A6B47] hover:text-[#1A6B47] sm:px-5"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#1A6B47]" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs text-[#46594C]">E-mail</span>
                      <span className="block break-all text-sm font-semibold text-[#14221B] sm:break-normal">
                        {BRAND_CONFIG.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#46594C]" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-[24px] border border-[#1A6B47]/15 bg-white p-4 shadow-[0_12px_30px_-16px_rgba(20,34,27,0.12)]">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#1A6B47]/15 bg-[#F6FBF5]">
                  <SafeImage
                    src={ANNETTE_PORTRAITS[1].image}
                    alt={ANNETTE_PORTRAITS[1].alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14221B]">
                    {BRAND_CONFIG.advisorName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#46594C]">
                    Échange direct avec Annette pour vos conseils personnalisés, coffrets et tarifs à
                    jour.
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-[28px] border border-[#1A6B47]/15 bg-white p-5 shadow-[0_12px_36px_-16px_rgba(20,34,27,0.08)] sm:p-8 lg:col-span-7">
              <h3 className="text-xl font-semibold text-[#14221B]">
                Envoyer un message rapide
              </h3>
              <p className="mt-1.5 text-sm text-[#46594C]">
                Préparez votre question ci-dessous : elle s’ouvre directement dans WhatsApp.
              </p>

              <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#14221B]"
                    >
                      Nom <span className="text-[#1A6B47]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#1A6B47]/20 bg-[#F6FBF5] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#46594C]/65 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#14221B]"
                    >
                      E-mail <span className="text-[#1A6B47]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#1A6B47]/20 bg-[#F6FBF5] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#46594C]/65 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-[#14221B]"
                  >
                    Produit ou gamme qui vous intéresse
                  </label>
                  <input
                    id="contact-topic"
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Ex. Aloe Vera Pêche, Zeitgard Pro, Parfum..."
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#1A6B47]/20 bg-[#F6FBF5] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#46594C]/65 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#14221B]"
                  >
                    Message <span className="text-[#1A6B47]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez brièvement votre besoin..."
                    className="mt-1.5 w-full rounded-2xl border border-[#1A6B47]/20 bg-[#F6FBF5] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#46594C]/65 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                  >
                    Erreur : {errorMsg}
                  </p>
                )}

                {whatsappReadyUrl && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#1A6B47]/30 bg-[#DCEFD9] px-4 py-3 text-xs text-[#14221B]"
                  >
                    <p className="font-semibold text-[#1A6B47]">
                      Message préparé pour WhatsApp.
                    </p>
                    <a
                      href={whatsappReadyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                    >
                      Ouvrir WhatsApp maintenant
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#125035]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Envoyer sur WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="rounded-t-[32px] bg-[#14221B] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-white/12 pb-10 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <p className="text-xl font-semibold text-white">{BRAND_CONFIG.brandName}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                Site vitrine d’Annette Ndanga, distributrice indépendante LR Health &amp; Beauty. Ce
                site n’est pas le site officiel de la marque. {BRAND_CONFIG.mottoPrimary}
              </p>
              <p className="mt-4 break-words text-xs text-white/70">
                Téléphone / WhatsApp : {BRAND_CONFIG.phoneDisplay} · {BRAND_CONFIG.email}
              </p>
            </div>

            <div className="min-w-0 md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B69249]">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li>
                  <a href="#accueil" className="hover:text-white hover:underline">
                    Accueil
                  </a>
                </li>
                <li>
                  <a href="#diagnostic" className="hover:text-white hover:underline">
                    Guide routine
                  </a>
                </li>
                <li>
                  <a href="#catalogue" className="hover:text-white hover:underline">
                    Catalogue
                  </a>
                </li>
                <li>
                  <a href="#rejoindre" className="hover:text-white hover:underline">
                    Client Privilégié &amp; Partenaire
                  </a>
                </li>
                <li>
                  <a href="#temoignages" className="hover:text-white hover:underline">
                    Témoignages
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white hover:underline">
                    Questions fréquentes
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONFIG.shopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    Boutique officielle LR
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-w-0 md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B69249]">
                Réseaux d’Annette Ndanga
              </p>
              <ul className="mt-3 flex flex-wrap gap-2.5 text-sm">
                {SOCIAL_PROFILES.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-white/90 transition-colors hover:border-white/30 hover:bg-white/12 hover:text-white"
                    >
                      <SocialLogo id={s.id} className="h-4 w-4 shrink-0" />
                      <span>{s.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 text-xs leading-relaxed text-white/70 md:flex-row md:items-end md:justify-between">
            <p className="max-w-4xl">
              Information réglementaire : les compléments alimentaires ne remplacent pas une
              alimentation variée et équilibrée ni un mode de vie sain. Ils ne sont pas destinés à
              diagnostiquer, traiter, guérir ou prévenir une maladie. En cas de condition médicale,
              de grossesse, d’allaitement ou de traitement en cours, demandez conseil à un
              professionnel de santé. Respectez la notice et la dose indiquée.
            </p>
            <p className="shrink-0 font-medium text-white/85 md:text-right">
              Powered by Wellborne
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
