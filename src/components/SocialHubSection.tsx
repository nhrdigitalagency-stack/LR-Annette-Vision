import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_PROFILES, STUDIO_VISUALS } from '../data/annetteData';
import { SafeImage } from './SafeImage';
import { SocialLogo } from './SocialLogos';

type SocialFilter = 'all' | 'video' | 'network';

export function SocialHubSection() {
  const [filter, setFilter] = useState<SocialFilter>('all');

  const visibleProfiles = SOCIAL_PROFILES.filter((profile) => {
    if (filter === 'all') return true;
    if (filter === 'video') {
      return profile.id === 'instagram' || profile.id === 'tiktok' || profile.id === 'youtube';
    }
    return profile.id === 'linkedin' || profile.id === 'facebook';
  });

  return (
    <section id="reseaux" className="border-b border-[#14221B]/10 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-gsap="reveal" className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1A6B47]">
              Réseaux sociaux &amp; contenus
            </p>
            <h2
              className="mt-2 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#14221B]"
              style={{ textWrap: 'balance' }}
            >
              Suivre l’expertise d’Annette au quotidien
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#526058]">
              Retrouvez ses démonstrations de routines bien-être, présentations produits LR et
              partages sur l’activité indépendante sur l’ensemble de ses plateformes officielles.
            </p>

            <div
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrer les réseaux sociaux"
            >
              {[
                { id: 'all' as const, label: 'Toutes les plateformes (5)' },
                { id: 'video' as const, label: 'Routines & vidéos' },
                { id: 'network' as const, label: 'Réseau & communauté' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:whitespace-nowrap ${
                      active
                        ? 'bg-[#14221B] text-white'
                        : 'border border-[#14221B]/12 bg-[#F8F7F4] text-[#526058] hover:text-[#14221B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <figure className="overflow-hidden rounded-[26px] border border-[#14221B]/12 bg-[#F8F7F4] shadow-[0_14px_34px_-18px_rgba(20,34,27,0.14)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={STUDIO_VISUALS.socialStudio.image}
                  alt={STUDIO_VISUALS.socialStudio.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#14221B]/8 px-5 py-3 text-xs font-medium text-[#526058]">
                Conseils vidéo, coulisses et présentations produits en direct chaque semaine.
              </figcaption>
            </figure>
          </div>
        </div>

        <div data-gsap="stagger-group" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProfiles.map((profile) => (
            <a
              key={profile.id}
              data-gsap="stagger-item"
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 flex-col justify-between rounded-[26px] border border-[#14221B]/12 bg-[#F8F7F4] p-5 transition-all duration-150 hover:border-[#1A6B47] hover:bg-white hover:shadow-[0_14px_34px_-16px_rgba(20,34,27,0.14)] sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#14221B]/10 bg-white shadow-xs transition-transform duration-150 group-hover:scale-105">
                      <SocialLogo id={profile.id} className="h-7 w-7" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-semibold leading-none text-[#14221B]">
                        {profile.name}
                      </h3>
                      <p className="mt-1.5 truncate text-xs font-medium text-[#526058]">{profile.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#526058] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A6B47]"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A6B47]">
                  {profile.formatLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#526058]">
                  {profile.editorialFocus}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14221B] group-hover:text-[#1A6B47]">
                {profile.ctaLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
