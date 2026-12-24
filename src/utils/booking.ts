import type {
  BookingAddOns,
  BookingFormData,
  BookingValidationErrors,
  Currency,
  MembershipTierId,
  PriceBreakdown,
  SavedBooking,
} from '../types';

export const CURRENCY_META: Record<
  Currency,
  { code: Currency; symbol: string; rateFromInr: number; locale: string; label: string }
> = {
  USD: { code: 'USD', symbol: '$', rateFromInr: 1 / 84.5, locale: 'en-US', label: 'USD $' },
  EUR: { code: 'EUR', symbol: '€', rateFromInr: 1 / 91.2, locale: 'de-DE', label: 'EUR €' },
  GBP: { code: 'GBP', symbol: '£', rateFromInr: 1 / 106.5, locale: 'en-GB', label: 'GBP £' },
  JPY: { code: 'JPY', symbol: '¥', rateFromInr: 1.82, locale: 'ja-JP', label: 'JPY ¥' },
  INR: { code: 'INR', symbol: '₹', rateFromInr: 1, locale: 'en-IN', label: 'INR ₹' },
};

export const MEMBERSHIP_PRICES_INR: Record<
  MembershipTierId,
  { price: number; original: number; maxTravellers: number }
> = {
  silver: { price: 19999, original: 24999, maxTravellers: 2 },
  gold: { price: 36999, original: 44999, maxTravellers: 4 },
  platinum: { price: 59999, original: 74999, maxTravellers: 6 },
};

export const ADDON_PRICES_INR: Record<keyof BookingAddOns, number> = {
  multilingualGuide: 6500,
  airportMeetGreet: 3800,
  sacredRitualPass: 2900,
};

export const STORAGE_KEY_BOOKINGS = 'ddi_saved_bookings_v1';
export const STORAGE_KEY_PREFS = 'ddi_user_prefs_v1';

export function convertInrPrice(amountInr: number, currency: Currency): number {
  if (!Number.isFinite(amountInr) || amountInr <= 0) return 0;
  const converted = amountInr * CURRENCY_META[currency].rateFromInr;
  if (currency === 'INR' || currency === 'JPY') {
    return Math.round(converted);
  }
  return Math.round(converted);
}

export function formatCurrency(amountInr: number, currency: Currency): string {
  const meta = CURRENCY_META[currency];
  const value = convertInrPrice(amountInr, currency);
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: 'currency',
      currency: meta.code,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${meta.symbol}${value.toLocaleString('en-US')}`;
  }
}

export function calculateBookingPrice(
  form: Pick<BookingFormData, 'mode' | 'tierId' | 'travellers' | 'addOns'>,
  singleTourBasePerCoupleInr: number,
): PriceBreakdown {
  const safeTravellers = Math.max(1, Math.min(12, Math.floor(form.travellers || 1)));
  const addOnsInr =
    (form.addOns.multilingualGuide ? ADDON_PRICES_INR.multilingualGuide : 0) +
    (form.addOns.airportMeetGreet ? ADDON_PRICES_INR.airportMeetGreet : 0) +
    (form.addOns.sacredRitualPass ? ADDON_PRICES_INR.sacredRitualPass : 0);

  if (form.mode === 'membership') {
    const plan = MEMBERSHIP_PRICES_INR[form.tierId];
    const discountInr = Math.max(0, plan.original - plan.price);
    const totalInr = plan.price + addOnsInr;
    return {
      baseInr: plan.original,
      discountInr,
      addOnsInr,
      totalInr,
      annualTripPayableInr: 0,
      perTravellerInr: Math.round(totalInr / safeTravellers),
    };
  }

  // Single international tour scales smoothly per traveller pair (base covers 2 travellers)
  const extraTravellers = Math.max(0, safeTravellers - 2);
  const perExtraRate = Math.round(singleTourBasePerCoupleInr * 0.42);
  const baseInr = singleTourBasePerCoupleInr + extraTravellers * perExtraRate;
  const totalInr = baseInr + addOnsInr;

  return {
    baseInr,
    discountInr: 0,
    addOnsInr,
    totalInr,
    annualTripPayableInr: totalInr,
    perTravellerInr: Math.round(totalInr / safeTravellers),
  };
}

export function validateBookingForm(
  form: BookingFormData,
  referenceDate: Date = new Date(),
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  const name = form.fullName.trim();
  if (name.length < 2) {
    errors.fullName = 'Please enter the lead traveller name.';
  }

  const email = form.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address for voucher delivery.';
  }

  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Please provide a contact phone or WhatsApp number (7+ digits).';
  }

  if (form.originCountry.trim().length < 2) {
    errors.originCountry = 'Please select or enter your country of residence.';
  }

  if (!form.departureDate) {
    errors.departureDate = 'Please choose a preferred departure date.';
  } else {
    const todayIso = formatIsoDate(referenceDate);
    if (form.departureDate < todayIso) {
      errors.departureDate = 'Departure date must be today or in the future.';
    }
  }

  if (!Number.isFinite(form.travellers) || form.travellers < 1) {
    errors.travellers = 'At least 1 traveller is required.';
  } else if (form.mode === 'membership') {
    const maxCap = MEMBERSHIP_PRICES_INR[form.tierId].maxTravellers;
    if (form.travellers > maxCap) {
      errors.travellers = `${capitalize(form.tierId)} membership covers up to ${maxCap} travellers. Upgrade your tier or switch to Single Tour.`;
    }
  } else if (form.travellers > 12) {
    errors.travellers = 'For groups larger than 12, please contact our concierge directly.';
  }

  return errors;
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultDepartureDate(daysAhead = 30, baseDate: Date = new Date()): string {
  const next = new Date(baseDate.getTime());
  next.setDate(next.getDate() + daysAhead);
  return formatIsoDate(next);
}

export function generateBookingReference(date: Date = new Date(), seed?: string): string {
  const year = date.getFullYear();
  if (seed) {
    const clean = seed.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 5).padEnd(4, 'X');
    return `DDI-${year}-${clean}`;
  }
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `DDI-${year}-${suffix}`;
}

export function loadSavedBookings(): SavedBooking[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_BOOKINGS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedBooking =>
        Boolean(item) &&
        typeof item.reference === 'string' &&
        typeof item.createdAt === 'string' &&
        item.data &&
        typeof item.data.fullName === 'string',
    );
  } catch {
    return [];
  }
}

export function persistSavedBookings(bookings: SavedBooking[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
