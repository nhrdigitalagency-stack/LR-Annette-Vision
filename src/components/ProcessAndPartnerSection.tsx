import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { PROCESS_STEPS, STUDIO_VISUALS, buildWhatsAppUrl } from '../data/annetteData';
import { SafeImage } from './SafeImage';

type StatusTab = 'client' | 'partenaire';

const STATUS_OPTIONS: Record<
  StatusTab,
  {
    title: string;
    subtitle: string;
    points: string[];
    ctaLabel: string;
    whatsappMessage: string;
  }
> = {
  client: {
    title: 'Client Privilégié',
    subtitle: 'Pour profiter des produits LR avec plus de simplicité et de douceur au quotidien.',
    points: [
      'Offres exclusives sur vos gammes favorites',
      'Conseils personnalisés selon l’évolution de vos besoins',
      'Commandes simplifiées sur la boutique LR',
      'Sans engagement dans la durée',
    ],
    ctaLabel: 'Je veux être Client Privilégié',
    whatsappMessage:
      'Bonjour Annette, je souhaite en savoir plus pour devenir Client Privilégié LR.',
  },
  partenaire: {
    title: 'Partenaire LR',
    subtitle: 'Pour transformer votre intérêt pour le bien-être en projet indépendant, à votre rythme.',
    points: [
      'Démarrage guidé avec explication claire de chaque étape',
      'Accompagnement humain et formation au sein de l’équipe',
      'Évolution à votre rythme, sans pression',
      'Modèle structuré pour développer un complément ou une activité',
    ],
    ctaLabel: 'Discuter du statut Partenaire',
    whatsappMessage:
      'Bonjour Annette, je souhaite découvrir le modèle Partenaire LR et vos conditions d’accompagnement.',
  },
};

export function ProcessAndPartnerSection() {
  const [activeStatus, setActiveStatus] = useState<StatusTab>('client');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [objective, setObjective] = useState('Complément de revenu');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const selectedPlan = STATUS_OPTIONS[activeStatus];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Veuillez renseigner votre nom et prénom.');
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg('Veuillez indiquer un numéro de téléphone ou WhatsApp valide.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Le format de l’adresse e-mail semble invalide.');
      return;
    }

    const composed =
      `Bonjour Annette, je souhaite échanger au sujet de l'espace Client Privilégié / Partenaire LR.\n` +
      `• Nom : ${fullName.trim()}\n` +
      `• Téléphone / WhatsApp : ${phone.trim()}\n` +
      `• E-mail : ${email.trim() || 'Non précisé'}\n` +
      `• Objectif : ${objective}\n` +
      (message.trim() ? `• Message : ${message.trim()}` : '');

    const url = buildWhatsAppUrl(composed);
    setGeneratedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rejoindre" className="border-b border-[#14221B]/10 bg-[#F8F7F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: 5-Step Process + Editorial Consultation Photo */}
        <div data-gsap="reveal" className="grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Comment ça marche
            </p>
            <h2
              className="mt-2 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Un parcours simple, humain et sans compte à créer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526058]">
              De la découverte de vos besoins jusqu’à la réception de vos soins LR, Annette reste votre
              interlocutrice directe à chaque étape.
            </p>
          </div>

          <div className="min-w-0 overflow-hidden rounded-[26px] border border-[#14221B]/10 bg-white p-2 shadow-[0_12px_36px_-16px_rgba(20,34,27,0.08)] lg:col-span-6">
            <SafeImage
              src={STUDIO_VISUALS.partnerConsultation.image}
              alt={STUDIO_VISUALS.partnerConsultation.alt}
              fallbackTitle="Accompagnement personnalisé LR"
              className="aspect-[16/9] w-full rounded-[18px] object-cover"
            />
          </div>
        </div>

        <ol data-gsap="stagger-group" className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              data-gsap="stagger-item"
              className="flex min-w-0 flex-col rounded-2xl border border-[#14221B]/10 bg-white p-5"
            >
              <span className="text-xs font-semibold tabular-nums text-[#B69249]">{item.step}</span>
              <h3 className="mt-2 text-base font-semibold leading-snug text-[#14221B]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526058]">{item.description}</p>
            </li>
          ))}
        </ol>

        {/* Part 2: Client Privilégié vs Partenaire + Form */}
        <div data-gsap="reveal" className="mt-16 grid gap-10 border-t border-[#14221B]/12 pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Deux façons d’en profiter
            </p>
            <h2
              className="mt-2 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Client Privilégié ou Partenaire LR ?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526058]">
              Choisissez la formule qui correspond à votre envie actuelle. Vous restez libre d’évoluer
              à votre rythme.
            </p>

            {/* Segmented Control */}
            <div
              className="mt-6 flex w-full flex-wrap gap-1 rounded-2xl border border-[#14221B]/12 bg-white p-1 sm:inline-flex sm:w-auto sm:rounded-full"
              role="tablist"
              aria-label="Choisir entre Client Privilégié et Partenaire LR"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeStatus === 'client'}
                onClick={() => setActiveStatus('client')}
                className={`min-h-[40px] flex-1 rounded-xl px-3.5 py-2 text-center text-xs font-semibold transition-colors sm:flex-initial sm:rounded-full sm:px-4 ${
                  activeStatus === 'client'
                    ? 'bg-[#14221B] text-white'
                    : 'text-[#526058] hover:text-[#14221B]'
                }`}
              >
                Client Privilégié
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeStatus === 'partenaire'}
                onClick={() => setActiveStatus('partenaire')}
                className={`min-h-[40px] flex-1 rounded-xl px-3.5 py-2 text-center text-xs font-semibold transition-colors sm:flex-initial sm:rounded-full sm:px-4 ${
                  activeStatus === 'partenaire'
                    ? 'bg-[#14221B] text-white'
                    : 'text-[#526058] hover:text-[#14221B]'
                }`}
              >
                Partenaire LR
              </button>
            </div>

            <div className="mt-6 rounded-[28px] border border-[#14221B]/12 bg-white p-5 shadow-[0_12px_36px_-16px_rgba(20,34,27,0.08)] sm:p-8">
              <h3 className="text-xl font-semibold text-[#14221B]">
                {selectedPlan.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526058]">{selectedPlan.subtitle}</p>

              <ul className="mt-6 space-y-3 border-t border-[#14221B]/10 pt-5">
                {selectedPlan.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#14221B]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1A6B47]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href={buildWhatsAppUrl(selectedPlan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1A6B47] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#125035] sm:w-auto sm:px-6 sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{selectedPlan.ctaLabel}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Partner / Info Request Form */}
          <div className="min-w-0 rounded-[28px] border border-[#14221B]/12 bg-white p-5 shadow-[0_12px_36px_-16px_rgba(20,34,27,0.08)] sm:p-8 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Espace information &amp; recrutement
            </p>
            <h3 className="mt-2 text-xl font-semibold text-[#14221B]">
              Demander une présentation personnalisée
            </h3>
            <p className="mt-2 text-sm text-[#526058]">
              Votre demande est préparée puis s’ouvre directement dans WhatsApp pour un échange sans
              engagement avec Annette.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="partner-name" className="block text-xs font-semibold text-[#14221B]">
                  Nom et prénom <span className="text-[#1A6B47]">*</span>
                </label>
                <input
                  id="partner-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex. Marie Dupont"
                  className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#14221B]/18 bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#526058]/60 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="partner-phone" className="block text-xs font-semibold text-[#14221B]">
                    Téléphone / WhatsApp <span className="text-[#1A6B47]">*</span>
                  </label>
                  <input
                    id="partner-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+33 6 ..."
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#14221B]/18 bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#526058]/60 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="partner-email" className="block text-xs font-semibold text-[#14221B]">
                    Adresse e-mail
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#14221B]/18 bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#526058]/60 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="partner-objective" className="block text-xs font-semibold text-[#14221B]">
                  Votre objectif
                </label>
                <select
                  id="partner-objective"
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#14221B]/18 bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#14221B] focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                >
                  <option value="Complément de revenu">Complément de revenu</option>
                  <option value="Activité principale">Activité principale</option>
                  <option value="Juste profiter des offres (Client Privilégié)">
                    Juste profiter des offres (Client Privilégié)
                  </option>
                  <option value="Découvrir le modèle LR">Découvrir le modèle LR</option>
                </select>
              </div>

              <div>
                <label htmlFor="partner-message" className="block text-xs font-semibold text-[#14221B]">
                  Message ou questions
                </label>
                <textarea
                  id="partner-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez vos disponibilités ou vos questions..."
                  className="mt-1.5 w-full rounded-2xl border border-[#14221B]/18 bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#14221B] placeholder:text-[#526058]/60 focus:border-[#1A6B47] focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                  Erreur : {errorMsg}
                </p>
              )}

              {generatedUrl && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#1A6B47]/30 bg-[#E8F2EC] px-4 py-3 text-xs text-[#14221B]"
                >
                  <p className="font-semibold text-[#1A6B47]">
                    Votre message WhatsApp est prêt.
                  </p>
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                  >
                    Ouvrir la conversation WhatsApp si elle ne s’est pas lancée
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#14221B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1A6B47]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Envoyer ma demande sur WhatsApp
              </button>

              <p className="text-xs text-[#526058]">
                Aucune donnée personnelle n’est stockée sur ce site : le message s’ouvre directement
                dans votre application WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
