import { Check, ArrowRight } from 'lucide-react';
import type { Currency, Language, MembershipTierId } from '../types';
import { MEMBERSHIP_PLANS, TESTIMONIALS } from '../data/content';
import { TRANSLATIONS } from '../data/translations';
import { formatCurrency } from '../utils/booking';

interface MembershipSectionProps {
  language: Language;
  currency: Currency;
  onChoosePlan: (tierId: MembershipTierId) => void;
}

export function MembershipSection({
  language,
  currency,
  onChoosePlan,
}: MembershipSectionProps) {
  const th = TRANSLATIONS[language].howItWorks;
  const tm = TRANSLATIONS[language].membership;

  return (
    <>
      {/* How It Works — 4-step editorial sequence */}
      <section className="border-t border-[#B67F28]/25 bg-[#FCEFD9] py-20 text-[#2C1019] sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B53E0D]">
              {th.kicker}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#2C1019] [text-wrap:balance] sm:text-4xl">
              {th.title}
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {th.steps.map((step) => (
              <div
                key={step.num}
                className="border-t border-[#B67F28]/35 pt-5"
              >
                <p className="font-mono text-sm font-medium tabular-nums text-[#B53E0D]">
                  {step.num}
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-[#2C1019]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#663E3A]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Membership Plans — real pricing from divinedestiniesindia.com */}
      <section
        id="memberships"
        className="parchment-surface border-t border-[#B67F28]/22 py-20 text-[#2C1019] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#B53E0D]">
              {tm.kicker}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#2C1019] [text-wrap:balance] sm:text-4xl">
              {tm.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#663E3A]">
              {tm.subtitle}
            </p>
          </div>

          <div className="card-3d-wrap mt-12 grid items-stretch gap-7 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => {
              const isGold = plan.featured;
              return (
                <div
                  key={plan.id}
                  className={`card-3d-lift flex flex-col justify-between rounded-xl p-7 ${
                    isGold
                      ? 'border-2 border-[#E49A28] bg-gradient-to-b from-[#2B0C18] to-[#1A070F] text-[#FFF5E4]'
                      : 'border border-[#B67F28]/30 bg-[#FFFDF8] text-[#2C1019]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={
                          isGold ? 'font-medium text-[#FFD97A]' : 'font-medium text-[#8C5B1D]'
                        }
                      >
                        {plan.audience}
                      </span>
                      <span
                        className={`font-mono font-medium tabular-nums ${
                          isGold ? 'text-[#FFA65C]' : 'text-[#B53E0D]'
                        }`}
                      >
                        {plan.discountPercent}% {tm.offSuffix}
                      </span>
                    </div>

                    <h3
                      className={`font-display mt-3 text-2xl font-semibold ${
                        isGold ? 'text-[#FFF5E4]' : 'text-[#2C1019]'
                      }`}
                    >
                      {plan.name}
                    </h3>

                    <p
                      className={`mt-1.5 text-xs ${
                        isGold ? 'text-[#E3C9B4]' : 'text-[#663E3A]'
                      }`}
                    >
                      {tm.upToTravellers} {plan.maxTravellers} travellers · 365 days
                    </p>

                    <div
                      className={`mt-5 flex items-baseline gap-3 border-y py-4 ${
                        isGold ? 'border-[#F5C75E]/28' : 'border-[#B67F28]/18'
                      }`}
                    >
                      <span
                        className={`font-mono text-3xl font-semibold tabular-nums ${
                          isGold ? 'text-[#FFD97A]' : 'text-[#2C1019]'
                        }`}
                      >
                        {formatCurrency(plan.priceInr, currency)}
                      </span>
                      <span
                        className={`font-mono text-sm line-through tabular-nums ${
                          isGold ? 'text-[#B59283]' : 'text-[#9A716A]'
                        }`}
                      >
                        {formatCurrency(plan.originalPriceInr, currency)}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm leading-relaxed">
                      {plan.inclusions.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isGold ? 'text-[#FFD97A]' : 'text-[#B53E0D]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={isGold ? 'text-[#F2D9C4]' : 'text-[#553230]'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onChoosePlan(plan.id)}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${
                      isGold
                        ? 'bg-gradient-to-r from-[#E4B24A] to-[#FFD97A] text-[#240914] hover:from-[#F2C35A] hover:to-[#FFE59B]'
                        : 'bg-[#2C1019] text-[#FFF5E4] hover:bg-[#D94F14]'
                    }`}
                  >
                    {tm.selectPlan} · {plan.id.charAt(0).toUpperCase() + plan.id.slice(1)}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Authentic Member Testimonials (translucent over blinking 3D starfield) */}
      <section
        id="stories"
        className="sanctum-surface border-t border-[#F5C75E]/25 py-20 text-[#FFF4E2]"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-xl">
            <h2 className="font-display gold-shimmer-text text-3xl font-semibold sm:text-4xl">
              {tm.testimonialsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#E3C9B4]">{tm.testimonialsSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#F5C75E]/25 bg-[#230A14]/76 p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#F2D9C4]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-[#F5C75E]/18 pt-4">
                  <p className="font-display text-base font-semibold text-[#FFD97A]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E3C9B4]">
                    {item.tierLabel} · {item.city} · {item.destination}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
