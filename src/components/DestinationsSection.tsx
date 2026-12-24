import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import type { Currency, DestinationRegion, Language } from '../types';
import { DESTINATIONS } from '../data/content';
import { TRANSLATIONS } from '../data/translations';
import { formatCurrency } from '../utils/booking';

interface DestinationsSectionProps {
  language: Language;
  currency: Currency;
  onBookDestination: (destinationId: string) => void;
}

export function DestinationsSection({
  language,
  currency,
  onBookDestination,
}: DestinationsSectionProps) {
  const t = TRANSLATIONS[language].destinations;
  const [regionFilter, setRegionFilter] = useState<'all' | DestinationRegion>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visible =
    regionFilter === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === regionFilter);

  const tabs: { id: 'all' | DestinationRegion; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'himalayan', label: t.filterHimalayan },
    { id: 'heritage', label: t.filterHeritage },
    { id: 'coastal', label: t.filterCoastal },
  ];

  return (
    <section id="destinations" className="sanctum-surface py-20 text-[#F7EFE2] sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#FFD97A]">
              {t.kicker}
            </p>
            <h2 className="font-display gold-shimmer-text mt-2 text-3xl font-semibold [text-wrap:balance] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E8CBB8]">
              {t.subtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#F5C75E]/28 bg-[#280B16]/85 p-1"
            role="tablist"
            aria-label="Filter destinations by region"
          >
            {tabs.map((tab) => {
              const active = regionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegionFilter(tab.id)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#E8B74B] text-[#1F0911]'
                      : 'text-[#F0D6C4] hover:bg-[#3F1324] hover:text-[#FFF8EC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card-3d-wrap mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((dest) => {
            const isExpanded = expandedId === dest.id;
            const imgFailed = failedImages[dest.id];

            return (
              <article
                key={dest.id}
                className="card-3d-lift flex flex-col overflow-hidden rounded-xl border border-[#F5C75E]/28 bg-[#230A14]/88 hover:border-[#FFD97A]/65"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#330F1D]">
                  {imgFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#4D1626] via-[#2B0C17] to-[#1A070E] p-6 text-center">
                      <p className="font-display text-xl text-[#FFD97A]">{dest.name}</p>
                      <p className="mt-1 text-xs text-[#E3C9B4]">{dest.sacredSite}</p>
                    </div>
                  ) : (
                    <img
                      src={dest.image}
                      alt={dest.packageTitle}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [dest.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[#F5C75E]">
                    {dest.durationLabel} · {dest.bestSeason}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-[#FFF5E4]">
                    {dest.packageTitle}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#E3C9B4]">
                    {dest.summary}
                  </p>

                  <p className="mt-4 border-t border-[#F5C75E]/20 pt-3 text-xs text-[#F2D9C4]">
                    {dest.sacredSite}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 space-y-3 border-t border-[#F5C75E]/20 pt-4">
                      {dest.itinerary.map((step) => (
                        <div key={step.day} className="text-xs">
                          <p className="font-semibold text-[#FFD97A]">
                            Day {step.day} · {step.title}
                          </p>
                          <p className="mt-0.5 leading-relaxed text-[#E3C9B4]">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 border-t border-[#F5C75E]/20 pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="whitespace-nowrap text-xs text-[#E3C9B4]">{t.fromLabel}</p>
                      <p className="font-mono text-base font-medium tabular-nums text-[#FFD97A]">
                        {formatCurrency(dest.singleTourBaseInr, currency)}
                      </p>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : dest.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md border border-[#F5C75E]/38 px-2.5 py-2 text-xs font-medium text-[#FFE7B3] transition-colors hover:bg-[#3A1221]"
                      >
                        {isExpanded ? t.hideItinerary : t.viewItinerary}
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onBookDestination(dest.id)}
                        className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md bg-gradient-to-r from-[#D94F14] to-[#EE791E] px-2.5 py-2 text-xs font-semibold text-[#FFF9F0] transition-colors hover:from-[#C2420D] hover:to-[#DC6814]"
                      >
                        {t.bookThis}
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
