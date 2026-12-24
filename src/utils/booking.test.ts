import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADDON_PRICES_INR,
  MEMBERSHIP_PRICES_INR,
  calculateBookingPrice,
  convertInrPrice,
  formatCurrency,
  generateBookingReference,
  validateBookingForm,
} from './booking';
import type { BookingFormData } from '../types';

const validForm: BookingFormData = {
  mode: 'membership',
  tierId: 'gold',
  destinationId: 'kashmir',
  travellers: 4,
  departureDate: '2027-02-15',
  fullName: 'Elena Rostova',
  email: 'elena.rostova@example.com',
  phone: '+49 170 5550192',
  originCountry: 'Germany',
  preferredLanguage: 'de',
  dietaryNote: 'Vegetarian',
  specialRequests: 'Airport pickup with English/German speaking driver.',
  addOns: {
    multilingualGuide: false,
    airportMeetGreet: false,
    sacredRitualPass: false,
  },
};

test('convertInrPrice converts INR accurately across currencies', () => {
  assert.equal(convertInrPrice(19999, 'INR'), 19999);
  assert.ok(convertInrPrice(84500, 'USD') >= 995 && convertInrPrice(84500, 'USD') <= 1005);
  assert.ok(convertInrPrice(19999, 'JPY') > 30000);
  assert.equal(convertInrPrice(-500, 'USD'), 0);
  assert.equal(convertInrPrice(Number.NaN, 'EUR'), 0);
});

test('formatCurrency returns localized symbol and digits', () => {
  assert.match(formatCurrency(36999, 'INR'), /36,999/);
  assert.match(formatCurrency(36999, 'USD'), /\$/);
  assert.match(formatCurrency(36999, 'EUR'), /€/);
});

test('calculateBookingPrice applies membership discount and $0 annual trip balance', () => {
  const res = calculateBookingPrice(
    {
      mode: 'membership',
      tierId: 'gold',
      travellers: 4,
      addOns: {
        multilingualGuide: true,
        airportMeetGreet: false,
        sacredRitualPass: true,
      },
    },
    45000,
  );
  assert.equal(res.baseInr, MEMBERSHIP_PRICES_INR.gold.original);
  assert.equal(
    res.discountInr,
    MEMBERSHIP_PRICES_INR.gold.original - MEMBERSHIP_PRICES_INR.gold.price,
  );
  assert.equal(
    res.addOnsInr,
    ADDON_PRICES_INR.multilingualGuide + ADDON_PRICES_INR.sacredRitualPass,
  );
  assert.equal(res.totalInr, MEMBERSHIP_PRICES_INR.gold.price + res.addOnsInr);
  assert.equal(res.annualTripPayableInr, 0);
  assert.equal(res.perTravellerInr, Math.round(res.totalInr / 4));
});

test('calculateBookingPrice scales single tour price for extra travellers', () => {
  const pair = calculateBookingPrice(
    {
      mode: 'single_tour',
      tierId: 'silver',
      travellers: 2,
      addOns: { multilingualGuide: false, airportMeetGreet: false, sacredRitualPass: false },
    },
    50000,
  );
  const quad = calculateBookingPrice(
    {
      mode: 'single_tour',
      tierId: 'silver',
      travellers: 4,
      addOns: { multilingualGuide: false, airportMeetGreet: false, sacredRitualPass: false },
    },
    50000,
  );
  assert.equal(pair.totalInr, 50000);
  assert.equal(pair.annualTripPayableInr, 50000);
  assert.equal(quad.totalInr, 50000 + 2 * Math.round(50000 * 0.42));
});

test('validateBookingForm passes valid input and catches empty/invalid fields', () => {
  const refDate = new Date('2026-12-23T00:00:00Z');
  assert.deepEqual(validateBookingForm(validForm, refDate), {});

  const badErrors = validateBookingForm(
    {
      ...validForm,
      fullName: ' ',
      email: 'not-an-email',
      phone: '123',
      originCountry: '',
      departureDate: '2026-01-01',
      tierId: 'silver',
      travellers: 5,
    },
    refDate,
  );

  assert.ok(badErrors.fullName);
  assert.ok(badErrors.email);
  assert.ok(badErrors.phone);
  assert.ok(badErrors.originCountry);
  assert.ok(badErrors.departureDate);
  assert.ok(badErrors.travellers);
});

test('generateBookingReference formats predictable DDI reference code', () => {
  const ref = generateBookingReference(new Date('2027-01-10T00:00:00Z'), 'kash9');
  assert.equal(ref, 'DDI-2027-KASH9');
  const randomRef = generateBookingReference(new Date('2027-01-10T00:00:00Z'));
  assert.match(randomRef, /^DDI-2027-[A-Z2-9]{5}$/);
});
