import { useEffect, useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import type { Currency, Language, MembershipTierId, TempleId } from './types';
import { TEMPLE_MODELS } from './data/content';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './data/translations';
import { CURRENCY_META, STORAGE_KEY_PREFS } from './utils/booking';
import { Header } from './components/Header';
import { TempleSanctum3D } from './components/TempleSanctum3D';
import { IndiaCulturalMap } from './components/IndiaCulturalMap';
import { DestinationsSection } from './components/DestinationsSection';
import { MembershipSection } from './components/MembershipSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { DivineStarfield3D } from './components/DivineStarfield3D';

function loadInitialPrefs(): { language: Language; currency: Currency } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFS);
    if (raw) {
      const parsed = JSON.parse(raw);
      const validLang = LANGUAGE_OPTIONS.some((l) => l.code === parsed.language)
        ? (parsed.language as Language)
        : 'en';
      const validCurr = parsed.currency in CURRENCY_META ? (parsed.currency as Currency) : 'USD';
      return { language: validLang, currency: validCurr };
    }
  } catch {
    // Ignore storage access errors
  }
  return { language: 'en', currency: 'USD' };
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => loadInitialPrefs().language);
  const [currency, setCurrency] = useState<Currency>(() => loadInitialPrefs().currency);
  const [templeId, setTempleId] = useState<TempleId>('nagara');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>('kashmir');
  const [selectedTierId, setSelectedTierId] = useState<MembershipTierId>('gold');
  const [bookingTriggerVersion, setBookingTriggerVersion] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_PREFS,
        JSON.stringify({ language, currency }),
      );
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = language;
  }, [language, currency]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookDestination = (destId: string) => {
    setSelectedDestinationId(destId);
    setBookingTriggerVersion((v) => v + 1);
    scrollToSection('booking');
  };

  const handleChoosePlan = (tierId: MembershipTierId) => {
    setSelectedTierId(tierId);
    setBookingTriggerVersion((v) => v + 1);
    scrollToSection('booking');
  };

  const handleInspectTempleFromMap = (nextTempleId: TempleId) => {
    setTempleId(nextTempleId);
    scrollToSection('temples');
  };

  const tHero = TRANSLATIONS[language].hero;
  const activeTempleMeta =
    TEMPLE_MODELS.find((m) => m.id === templeId) ?? TEMPLE_MODELS[0];

  return (
    <div id="top" className="relative min-h-screen bg-[#18070E] text-[#FFF4E2]">
      <DivineStarfield3D />

      <div className="relative z-10">
        <Header language={language} onNavigate={scrollToSection} />

        <main>
          {/* Hero & Interactive 3D Sacred Temple Sanctum */}
          <section id="temples" className="sanctum-surface pb-16 pt-6 sm:pb-24 sm:pt-7">
            <div className="mx-auto max-w-7xl px-6">
              {/* Compact International Language & Currency Strip (kept out of top header) */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#F5C75E]/22 pb-3">
                <div className="inline-flex items-center gap-2 text-xs text-[#F5C75E]">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tHero.internationalLabel}</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div
                    className="flex flex-wrap items-center gap-1"
                    role="group"
                    aria-label={tHero.languageLabel}
                  >
                    {LANGUAGE_OPTIONS.map((opt) => {
                      const active = opt.code === language;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => setLanguage(opt.code)}
                          aria-pressed={active}
                          className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#E8B74B] text-[#1F0911]'
                              : 'text-[#E3C9B4] hover:bg-[#371120] hover:text-[#FFF5E4]'
                          }`}
                        >
                          {opt.short}
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden h-4 w-px bg-[#F5C75E]/28 sm:inline-block" aria-hidden="true" />

                  <div
                    className="flex items-center gap-1"
                    role="group"
                    aria-label={tHero.currencyLabel}
                  >
                    {(Object.keys(CURRENCY_META) as Currency[]).map((code) => {
                      const active = code === currency;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setCurrency(code)}
                          aria-pressed={active}
                          className={`whitespace-nowrap rounded px-2 py-1 font-mono text-xs font-medium tabular-nums transition-colors ${
                            active
                              ? 'bg-[#D95316] text-[#FFF9F0]'
                              : 'text-[#E3C9B4] hover:bg-[#371120] hover:text-[#FFF5E4]'
                          }`}
                        >
                          {code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Hero Editorial Intro */}
              <div className="grid items-end gap-6 pb-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold tracking-[0.1em] text-[#FFD97A]">
                    {tHero.kicker}
                  </p>
                  <h1 className="font-display gold-shimmer-text mt-2 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-[0.01em] [text-wrap:balance] sm:text-4xl lg:text-[2.85rem]">
                    {tHero.headline}
                  </h1>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#EED5C2]">
                    {tHero.subtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToSection('booking')}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-gradient-to-r from-[#D94F14] to-[#EE791E] px-5 py-2.5 text-sm font-semibold text-[#FFF9F0] shadow-[0_10px_28px_-10px_rgba(238,121,30,0.65)] transition-transform hover:-translate-y-0.5 hover:from-[#C2420D] hover:to-[#DC6814]"
                    >
                      {tHero.primaryCta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('map')}
                      className="whitespace-nowrap rounded-md border border-[#F5C75E]/45 bg-[#2A0B17]/70 px-4 py-2.5 text-sm font-medium text-[#FFE49E] transition-colors hover:bg-[#3E1223]"
                    >
                      {tHero.secondaryCta}
                    </button>
                  </div>
                </div>
              </div>

              {/* Full-Width Interactive 3D Sacred Temple Viewer */}
              <TempleSanctum3D
                templeId={templeId}
                onSelectTemple={setTempleId}
                language={language}
                onExploreMap={() => scrollToSection('map')}
              />

              {/* Full-Width 4-Column Architectural Notes Row below 3D stage */}
              <div className="mt-8 grid gap-6 border-t border-[#F5C75E]/22 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                {activeTempleMeta.architecturalNotes.map((note, idx) => (
                  <div key={note.label}>
                    <p className="font-mono text-xs font-medium tabular-nums text-[#FFD97A]">
                      0{idx + 1}. {note.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E3C9B4]">
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Warm Cultural Map of India */}
          <IndiaCulturalMap
            language={language}
            currency={currency}
            selectedDestinationId={selectedDestinationId}
            onSelectDestination={setSelectedDestinationId}
            onReserveDestination={handleBookDestination}
            onInspectTemple={handleInspectTempleFromMap}
          />

          {/* 6 Curated Destinations with Generated Golden-Hour Imagery */}
          <DestinationsSection
            language={language}
            currency={currency}
            onBookDestination={handleBookDestination}
          />

          {/* How It Works + Annual Membership Plans + Real Testimonials */}
          <MembershipSection
            language={language}
            currency={currency}
            onChoosePlan={handleChoosePlan}
          />

          {/* Multilingual & Multi-Currency Booking Desk */}
          <BookingSection
            language={language}
            currency={currency}
            onLanguageChange={setLanguage}
            onCurrencyChange={setCurrency}
            preselectedDestinationId={selectedDestinationId}
            preselectedTierId={selectedTierId}
            bookingTriggerVersion={bookingTriggerVersion}
          />
        </main>

        <Footer language={language} onNavigate={scrollToSection} />
      </div>
    </div>
  );
}
