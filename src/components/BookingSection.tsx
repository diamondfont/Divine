import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Printer, Trash2 } from 'lucide-react';
import type {
  BookingFormData,
  BookingValidationErrors,
  Currency,
  Language,
  MembershipTierId,
  SavedBooking,
} from '../types';
import { DESTINATIONS, MEMBERSHIP_PLANS, ORIGIN_COUNTRIES } from '../data/content';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from '../data/translations';
import {
  ADDON_PRICES_INR,
  CURRENCY_META,
  calculateBookingPrice,
  formatCurrency,
  generateBookingReference,
  getDefaultDepartureDate,
  loadSavedBookings,
  persistSavedBookings,
  validateBookingForm,
} from '../utils/booking';

interface BookingSectionProps {
  language: Language;
  currency: Currency;
  onLanguageChange: (lang: Language) => void;
  onCurrencyChange: (curr: Currency) => void;
  preselectedDestinationId: string;
  preselectedTierId: MembershipTierId;
  bookingTriggerVersion: number;
}

export function BookingSection({
  language,
  currency,
  onLanguageChange,
  onCurrencyChange,
  preselectedDestinationId,
  preselectedTierId,
  bookingTriggerVersion,
}: BookingSectionProps) {
  const t = TRANSLATIONS[language].booking;

  const [form, setForm] = useState<BookingFormData>(() => ({
    mode: 'membership',
    tierId: preselectedTierId,
    destinationId: preselectedDestinationId,
    travellers: 2,
    departureDate: getDefaultDepartureDate(35),
    fullName: '',
    email: '',
    phone: '',
    originCountry: 'United States',
    preferredLanguage: language,
    dietaryNote: '',
    specialRequests: '',
    addOns: {
      multilingualGuide: true,
      airportMeetGreet: false,
      sacredRitualPass: false,
    },
  }));

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() =>
    loadSavedBookings(),
  );

  // Sync preselected destination / tier when user clicks from map, destinations, or plans
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      destinationId: preselectedDestinationId,
      tierId: preselectedTierId,
      preferredLanguage: language,
    }));
    if (bookingTriggerVersion > 0) {
      setConfirmedBooking(null);
    }
  }, [preselectedDestinationId, preselectedTierId, bookingTriggerVersion, language]);

  const activeDest = useMemo(
    () => DESTINATIONS.find((d) => d.id === form.destinationId) ?? DESTINATIONS[0],
    [form.destinationId],
  );

  const pricing = useMemo(
    () =>
      calculateBookingPrice(
        {
          mode: form.mode,
          tierId: form.tierId,
          travellers: form.travellers,
          addOns: form.addOns,
        },
        activeDest.singleTourBaseInr,
      ),
    [form.mode, form.tierId, form.travellers, form.addOns, activeDest.singleTourBaseInr],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const record: SavedBooking = {
      reference: generateBookingReference(new Date()),
      createdAt: new Date().toISOString(),
      currency,
      status: 'Confirmed Inquiry',
      data: { ...form, addOns: { ...form.addOns } },
      pricing,
    };

    const next = [record, ...savedBookings];
    setSavedBookings(next);
    persistSavedBookings(next);
    setConfirmedBooking(record);
    setErrors({});
  };

  const handleCancelSaved = (reference: string) => {
    const next = savedBookings.map((b) =>
      b.reference === reference ? { ...b, status: 'Cancelled' as const } : b,
    );
    setSavedBookings(next);
    persistSavedBookings(next);
    if (confirmedBooking?.reference === reference) {
      setConfirmedBooking({ ...confirmedBooking, status: 'Cancelled' });
    }
  };

  const handleDeleteSaved = (reference: string) => {
    const next = savedBookings.filter((b) => b.reference !== reference);
    setSavedBookings(next);
    persistSavedBookings(next);
  };

  return (
    <section
      id="booking"
      className="parchment-surface border-t border-[#8A622B]/20 py-20 text-[#23170C] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B53E0D]">
              {t.kicker}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#2C1019] [text-wrap:balance] sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#663E3A]">
              {t.subtitle}
            </p>
          </div>

          {/* Language & Currency Bar inside Booking */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs font-medium text-[#5C4632]">
              <span>Lang</span>
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                aria-label="Booking language"
                className="rounded-md border border-[#8A622B]/35 bg-[#FFFBF3] px-2.5 py-1.5 text-xs font-semibold text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-xs font-medium text-[#5C4632]">
              <span>Currency</span>
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                aria-label="Display currency"
                className="rounded-md border border-[#8A622B]/35 bg-[#FFFBF3] px-2.5 py-1.5 text-xs font-semibold text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
              >
                {(Object.keys(CURRENCY_META) as Currency[]).map((code) => (
                  <option key={code} value={code}>
                    {CURRENCY_META[code].label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Form OR Confirmed Voucher */}
          <div className="min-w-0 lg:col-span-8">
            {confirmedBooking ? (
              <div
                data-testid="booking-confirmation"
                className="print-voucher rounded-xl border border-[#8A622B]/35 bg-[#FFFBF3] p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#8A622B]/20 pb-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#A6430E]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#23170C]">
                        {t.voucherHeading}
                      </h3>
                      <p className="mt-1 text-sm text-[#5C4632]">{t.voucherSubheading}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-medium text-[#7A592C]">Reference</p>
                    <p className="font-mono text-lg font-semibold tabular-nums text-[#A6430E]">
                      {confirmedBooking.reference}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#7A592C]">{t.fullNameLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#23170C]">
                      {confirmedBooking.data.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#7A592C]">{t.emailLabel}</dt>
                    <dd className="mt-0.5 font-medium text-[#23170C]">
                      {confirmedBooking.data.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#7A592C]">{t.selectDestination}</dt>
                    <dd className="mt-0.5 font-semibold text-[#23170C]">
                      {DESTINATIONS.find((d) => d.id === confirmedBooking.data.destinationId)
                        ?.packageTitle ?? confirmedBooking.data.destinationId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#7A592C]">{t.departureDateLabel}</dt>
                    <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#23170C]">
                      {confirmedBooking.data.departureDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#7A592C]">{t.countryLabel}</dt>
                    <dd className="mt-0.5 font-medium text-[#23170C]">
                      {confirmedBooking.data.originCountry} · {confirmedBooking.data.travellers} travellers
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#7A592C]">{t.totalDueNow}</dt>
                    <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#23170C]">
                      {formatCurrency(confirmedBooking.pricing.totalInr, currency)}
                    </dd>
                  </div>
                </dl>

                <div className="no-print mt-8 flex flex-wrap gap-3 border-t border-[#8A622B]/20 pt-5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-md border border-[#8A622B]/40 px-4 py-2.5 text-sm font-medium text-[#2C1E12] transition-colors hover:bg-[#EFE2CB]"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    {t.printVoucher}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="rounded-md bg-[#C85A17] px-5 py-2.5 text-sm font-semibold text-[#FFF9F0] transition-colors hover:bg-[#A6430E]"
                  >
                    {t.newBooking}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#8A622B]/28 bg-[#FFFBF3] p-6 sm:p-8"
              >
                {/* Mode Toggle */}
                <div className="flex flex-wrap rounded-lg border border-[#8A622B]/25 bg-[#F2E6D2] p-1 sm:inline-flex">
                  {(
                    [
                      { id: 'membership', label: t.modeMembership },
                      { id: 'single_tour', label: t.modeSingle },
                    ] as const
                  ).map((modeOpt) => {
                    const active = form.mode === modeOpt.id;
                    return (
                      <button
                        key={modeOpt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            mode: modeOpt.id,
                          }))
                        }
                        className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#2C1E12] text-[#F4D28A]'
                            : 'text-[#5C4632] hover:text-[#23170C]'
                        }`}
                      >
                        {modeOpt.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tier + Destination + Travellers + Date */}
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {form.mode === 'membership' && (
                    <div>
                      <label
                        htmlFor="booking-tier"
                        className="block text-xs font-semibold text-[#3B2918]"
                      >
                        {t.selectTier}
                      </label>
                      <select
                        id="booking-tier"
                        value={form.tierId}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            tierId: e.target.value as MembershipTierId,
                          }))
                        }
                        className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                      >
                        {MEMBERSHIP_PLANS.map((plan) => (
                          <option key={plan.id} value={plan.id}>
                            {plan.name} — {formatCurrency(plan.priceInr, currency)} (max {plan.maxTravellers})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className={form.mode === 'single_tour' ? 'sm:col-span-2' : ''}>
                    <label
                      htmlFor="booking-destination"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.selectDestination}
                    </label>
                    <select
                      id="booking-destination"
                      value={form.destinationId}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, destinationId: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    >
                      {DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.id}>
                          {dest.name} — {dest.durationLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-travellers"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.travellersLabel}
                    </label>
                    <input
                      id="booking-travellers"
                      type="number"
                      min={1}
                      max={12}
                      value={form.travellers}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          travellers: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    />
                    {errors.travellers && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9A2A12]">
                        {errors.travellers}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.departureDateLabel}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={form.departureDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, departureDate: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    />
                    {errors.departureDate && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9A2A12]">
                        {errors.departureDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* Traveller Personal Details */}
                <div className="mt-6 grid gap-5 border-t border-[#8A622B]/15 pt-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-fullname"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.fullNameLabel}
                    </label>
                    <input
                      id="booking-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="e.g. Clara Lindholm"
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] placeholder:text-[#9A846B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9A2A12]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="clara@example.com"
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] placeholder:text-[#9A846B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9A2A12]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+1 415 555 0199"
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#23170C] placeholder:text-[#9A846B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9A2A12]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-country"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.countryLabel}
                    </label>
                    <select
                      id="booking-country"
                      value={form.originCountry}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, originCountry: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    >
                      {ORIGIN_COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    {errors.originCountry && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9A2A12]">
                        {errors.originCountry}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-guide-lang"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.guideLangLabel}
                    </label>
                    <select
                      id="booking-guide-lang"
                      value={form.preferredLanguage}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredLanguage: e.target.value as Language,
                        }))
                      }
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    >
                      {LANGUAGE_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-dietary"
                      className="block text-xs font-semibold text-[#3B2918]"
                    >
                      {t.dietaryLabel}
                    </label>
                    <input
                      id="booking-dietary"
                      type="text"
                      value={form.dietaryNote}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, dietaryNote: e.target.value }))
                      }
                      placeholder="Vegetarian, Vegan, Halal, Gluten-free..."
                      className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] placeholder:text-[#9A846B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                    />
                  </div>
                </div>

                {/* Add-ons */}
                <fieldset className="mt-6 border-t border-[#8A622B]/15 pt-6">
                  <legend className="text-xs font-semibold text-[#3B2918]">
                    {t.addOnsTitle}
                  </legend>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {(
                      [
                        {
                          key: 'multilingualGuide',
                          label: t.addonGuide,
                          price: ADDON_PRICES_INR.multilingualGuide,
                        },
                        {
                          key: 'airportMeetGreet',
                          label: t.addonAirport,
                          price: ADDON_PRICES_INR.airportMeetGreet,
                        },
                        {
                          key: 'sacredRitualPass',
                          label: t.addonRitual,
                          price: ADDON_PRICES_INR.sacredRitualPass,
                        },
                      ] as const
                    ).map((addon) => {
                      const checked = form.addOns[addon.key];
                      return (
                        <label
                          key={addon.key}
                          className={`flex cursor-pointer flex-col justify-between rounded-lg border p-3.5 text-xs transition-colors ${
                            checked
                              ? 'border-[#C85A17] bg-[#FCEFE2]'
                              : 'border-[#8A622B]/25 bg-[#FFFFFF] hover:bg-[#F8F1E4]'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  addOns: {
                                    ...prev.addOns,
                                    [addon.key]: e.target.checked,
                                  },
                                }))
                              }
                              className="mt-0.5 accent-[#C85A17]"
                            />
                            <span className="font-medium leading-snug text-[#23170C]">
                              {addon.label}
                            </span>
                          </div>
                          <span className="mt-2 font-mono font-medium tabular-nums text-[#A6430E]">
                            +{formatCurrency(addon.price, currency)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Special Requests */}
                <div className="mt-5">
                  <label
                    htmlFor="booking-requests"
                    className="block text-xs font-semibold text-[#3B2918]"
                  >
                    {t.specialRequestsLabel}
                  </label>
                  <textarea
                    id="booking-requests"
                    rows={2}
                    value={form.specialRequests}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, specialRequests: e.target.value }))
                    }
                    placeholder="Flight number, mobility support, anniversary dinner..."
                    className="mt-1.5 w-full rounded-md border border-[#8A622B]/35 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#23170C] placeholder:text-[#9A846B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A17]"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#8A622B]/15 pt-6">
                  <p className="max-w-sm text-xs text-[#5C4632]">{t.zeroSurgeNote}</p>
                  <button
                    type="submit"
                    className="rounded-md bg-gradient-to-r from-[#D94F14] to-[#EE791E] px-7 py-3 text-sm font-semibold text-[#FFF9F0] shadow-[0_10px_24px_-10px_rgba(217,79,20,0.65)] transition-transform hover:-translate-y-0.5 hover:from-[#C2420D] hover:to-[#DC6814] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C1019]"
                  >
                    {t.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Live Price Summary + Saved Reservations */}
          <div className="min-w-0 space-y-6 lg:col-span-4">
            <aside className="rounded-xl border border-[#F5C75E]/38 bg-gradient-to-b from-[#2A0B17] to-[#1A070F] p-6 text-[#FFF5E4] shadow-[0_18px_40px_-18px_rgba(42,11,23,0.6)]">
              <h3 className="font-display text-lg font-semibold text-[#FFD97A]">
                {t.summaryTitle}
              </h3>
              <p className="mt-1 text-xs text-[#E3C9B4]">
                {activeDest.packageTitle} · {form.travellers}{' '}
                {form.travellers === 1 ? 'traveller' : 'travellers'}
              </p>

              <dl className="mt-5 space-y-3 border-y border-[#D4A14B]/20 py-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-[#D4C3A7]">{t.basePrice}</dt>
                  <dd className="font-mono tabular-nums text-[#FAF2E4]">
                    {formatCurrency(pricing.baseInr, currency)}
                  </dd>
                </div>

                {pricing.discountInr > 0 && (
                  <div className="flex items-center justify-between">
                    <dt className="text-[#E8C070]">{t.membershipDiscount}</dt>
                    <dd className="font-mono tabular-nums text-[#E8C070]">
                      −{formatCurrency(pricing.discountInr, currency)}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <dt className="text-[#D4C3A7]">{t.addOnsSubtotal}</dt>
                  <dd className="font-mono tabular-nums text-[#FAF2E4]">
                    {formatCurrency(pricing.addOnsInr, currency)}
                  </dd>
                </div>

                {form.mode === 'membership' && (
                  <div className="flex items-center justify-between">
                    <dt className="text-[#D4C3A7]">{t.annualTripPayable}</dt>
                    <dd className="font-mono tabular-nums text-[#F4D28A]">
                      {formatCurrency(0, currency)}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#FAF2E4]">
                  {t.totalDueNow}
                </span>
                <span
                  data-testid="booking-total-display"
                  className="font-mono text-2xl font-semibold tabular-nums text-[#F4D28A]"
                >
                  {formatCurrency(pricing.totalInr, currency)}
                </span>
              </div>
              <p className="mt-1 text-right font-mono text-xs tabular-nums text-[#CBBBA0]">
                {t.perTraveller}: {formatCurrency(pricing.perTravellerInr, currency)}
              </p>
            </aside>

            {/* Saved Reservations Persistence Panel */}
            <div
              data-testid="saved-bookings-panel"
              className="rounded-xl border border-[#8A622B]/25 bg-[#FFFBF3] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[#23170C]">
                  {t.savedBookingsTitle}
                </h3>
                <span
                  data-testid="saved-bookings-count"
                  className="font-mono text-xs font-semibold tabular-nums text-[#A6430E]"
                >
                  {savedBookings.length}
                </span>
              </div>

              {savedBookings.length === 0 ? (
                <p className="mt-3 text-xs leading-relaxed text-[#6E563E]">
                  {t.noSavedBookings}
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {savedBookings.map((item) => {
                    const destName =
                      DESTINATIONS.find((d) => d.id === item.data.destinationId)?.name ??
                      item.data.destinationId;
                    const cancelled = item.status === 'Cancelled';
                    return (
                      <li
                        key={item.reference}
                        className="rounded-lg border border-[#8A622B]/20 bg-[#F8F1E4] p-3.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-semibold tabular-nums text-[#23170C]">
                            {item.reference}
                          </span>
                          <span
                            className={`font-medium ${
                              cancelled ? 'text-[#8B3A26]' : 'text-[#8F5D14]'
                            }`}
                          >
                            {cancelled ? t.statusCancelled : t.statusConfirmed}
                          </span>
                        </div>
                        <p className="mt-1 font-medium text-[#3B2918]">
                          {item.data.fullName} · {destName}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#6E563E]">
                          {item.data.departureDate} ·{' '}
                          {formatCurrency(item.pricing.totalInr, currency)}
                        </p>
                        <div className="mt-2.5 flex items-center gap-3">
                          {!cancelled && (
                            <button
                              type="button"
                              onClick={() => handleCancelSaved(item.reference)}
                              className="text-[11px] font-semibold text-[#9A3412] underline underline-offset-2 hover:text-[#6E2208]"
                            >
                              {t.cancelBooking}
                            </button>
                          )}
                          <button
                            type="button"
                            aria-label={`Remove reservation ${item.reference}`}
                            onClick={() => handleDeleteSaved(item.reference)}
                            className="ml-auto text-[#7A592C] hover:text-[#9A3412]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
