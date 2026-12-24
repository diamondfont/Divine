import { ArrowRight, Compass, Landmark, Calendar } from 'lucide-react';
import type { Currency, Language, TempleId } from '../types';
import { DESTINATIONS } from '../data/content';
import { TRANSLATIONS } from '../data/translations';
import { formatCurrency } from '../utils/booking';
import { SacredIndiaGlobe3D } from './SacredIndiaGlobe3D';

interface IndiaCulturalMapProps {
  language: Language;
  currency: Currency;
  selectedDestinationId: string;
  onSelectDestination: (id: string) => void;
  onReserveDestination: (id: string) => void;
  onInspectTemple: (templeId: TempleId) => void;
}

export function IndiaCulturalMap({
  language,
  currency,
  selectedDestinationId,
  onSelectDestination,
  onReserveDestination,
  onInspectTemple,
}: IndiaCulturalMapProps) {
  const t = TRANSLATIONS[language].mapSection;

  const active =
    DESTINATIONS.find((d) => d.id === selectedDestinationId) ?? DESTINATIONS[0];

  return (
    <section
      id="map"
      className="parchment-surface flex scroll-mt-[72px] flex-col justify-center border-y border-[#B67F28]/25 py-6 text-[#2C1019] sm:py-8 lg:min-h-[calc(100vh-72px)] lg:py-6"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col gap-1.5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B53E0D]">
              {t.kicker}
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#2C1019] [text-wrap:balance] sm:text-3xl lg:text-[2rem] lg:leading-tight">
              {t.title}
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-snug text-[#663E3A] lg:text-right">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-4 grid items-stretch gap-5 lg:grid-cols-12">
          {/* Interactive 3D Golden Sacred Globe */}
          <div className="relative flex min-w-0 flex-col justify-between rounded-xl border border-[#F5C75E]/38 bg-[#1B0710] p-3.5 shadow-[0_24px_56px_-22px_rgba(44,16,25,0.55)] sm:p-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5C75E]/18 pb-2.5 text-xs text-[#E8CBB8]">
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF8C2E]" aria-hidden="true" />
                  {t.legendSite}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-5 border-t border-dashed border-[#FFD26A]" aria-hidden="true" />
                  Global Arrival Routes
                </span>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#F5C75E]">
                8°–37° N · 68°–97° E
              </span>
            </div>

            <div className="my-2.5 flex w-full min-w-0 flex-1 items-center">
              <SacredIndiaGlobe3D
                destinations={DESTINATIONS}
                selectedId={active.id}
                onSelectDestination={onSelectDestination}
              />
            </div>

            {/* Compact region quick-selector row for mobile & keyboard ease */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#F5C75E]/18 pt-2.5">
              {DESTINATIONS.map((dest) => {
                const isActive = dest.id === active.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => onSelectDestination(dest.id)}
                    aria-pressed={isActive}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A] ${
                      isActive
                        ? 'bg-gradient-to-r from-[#D94F14] to-[#EE791E] text-[#FFF9F0]'
                        : 'border border-[#F5C75E]/22 bg-[#2B0C18] text-[#F0D6C4] hover:bg-[#3F1324] hover:text-[#FFF8EC]'
                    }`}
                  >
                    {dest.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Destination Cultural Detail Panel */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[#8A622B]/25 bg-[#FFFBF3] lg:col-span-6">
            <div>
              <div className="relative h-40 w-full overflow-hidden bg-[#2C1E12] sm:h-44 lg:h-[clamp(130px,20vh,202px)]">
                <img
                  src={active.image}
                  alt={active.packageTitle}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1109]/85 via-[#1A1109]/25 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 text-[#FAF2E4]">
                  <p className="text-[11px] font-medium text-[#F4D28A]">
                    {active.durationLabel} · {active.coordinates.lat}, {active.coordinates.lng}
                  </p>
                  <h3 className="font-display mt-0.5 text-xl font-semibold sm:text-2xl">
                    {active.packageTitle}
                  </h3>
                </div>
              </div>

              <div className="p-3.5 sm:p-4">
                <p className="text-[13px] leading-snug text-[#4E3A28]">{active.summary}</p>

                <div className="mt-2.5 grid gap-3 border-y border-[#8A622B]/15 py-2 sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-[#A6430E]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold text-[#7A592C]">
                        {t.sacredSiteLabel}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#23170C] sm:text-sm">
                        {active.sacredSite}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A6430E]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold text-[#7A592C]">
                        {t.bestSeasonLabel}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#23170C] sm:text-sm">
                        {active.bestSeason}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold text-[#2C1E12]">
                      {t.highlightsTitle}
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs leading-snug text-[#5C4632]">
                      {active.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C85A17]" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#2C1E12]">
                      {t.etiquetteTitle}
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs leading-snug text-[#5C4632]">
                      {active.culturalEtiquette.map((tip) => (
                        <li key={tip} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B5822D]" aria-hidden="true" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B67F28]/20 bg-[#FBEED6] px-4 py-2.5 sm:px-5">
              <div>
                <p className="text-[11px] text-[#7A4A42]">Single tour reference</p>
                <p className="font-mono text-lg font-medium tabular-nums text-[#2C1019]">
                  {formatCurrency(active.singleTourBaseInr, currency)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onInspectTemple(active.templeId)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#B67F28]/45 bg-transparent px-4 py-2 text-xs font-semibold text-[#4A1C26] transition-colors hover:bg-[#F1DCBA]"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.inspect3DBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onReserveDestination(active.id)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-gradient-to-r from-[#D94F14] to-[#EE791E] px-5 py-2 text-xs font-semibold text-[#FFF9F0] transition-colors hover:from-[#C2420D] hover:to-[#DC6814]"
                >
                  {t.reserveBtn}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
