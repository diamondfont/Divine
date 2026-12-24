import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import type { Language } from '../types';
import { OFFICIAL_CONTACT } from '../data/content';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const tf = TRANSLATIONS[language].footer;
  const tn = TRANSLATIONS[language].nav;

  return (
    <footer className="border-t border-[#F5C75E]/25 bg-[#16060D]/88 py-16 text-[#F0D6C4]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            aria-label="Divine Destinies India — Back to top"
            className="inline-flex items-center bg-transparent transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A]"
          >
            <img
              src="/assets/aistudio/image_logo_dfa1084a.png"
              alt={`${OFFICIAL_CONTACT.brandName} — Your Journey Our Priority`}
              className="h-16 w-auto object-contain sm:h-[76px] [filter:drop-shadow(0_0_0.7px_rgba(255,244,222,0.98))_drop-shadow(0_0_1.5px_rgba(255,232,178,0.9))_drop-shadow(0_0_9px_rgba(245,199,94,0.3))]"
              decoding="async"
            />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8B9A6]">
            {tf.tagline}
          </p>
          <p className="mt-5 text-xs text-[#B69083]">
            Source catalog reference:{' '}
            <a
              href={OFFICIAL_CONTACT.website}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#F5C75E]/45 underline-offset-2 hover:text-[#FFD97A]"
            >
              divinedestiniesindia.com
            </a>
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.08em] text-[#FFD97A]">
            {tf.linksHeading}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { id: 'temples', label: tn.temples },
              { id: 'map', label: tn.map },
              { id: 'destinations', label: tn.destinations },
              { id: 'memberships', label: tn.memberships },
              { id: 'booking', label: tn.bookCta },
            ].map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="text-[#E6C9B5] transition-colors hover:text-[#FFD97A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-semibold tracking-[0.08em] text-[#FFD97A]">
            {tf.officeHeading}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#E6C9B5]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C75E]" aria-hidden="true" />
              <span>{OFFICIAL_CONTACT.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#F5C75E]" aria-hidden="true" />
              <span className="font-mono tabular-nums">{OFFICIAL_CONTACT.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#F5C75E]" aria-hidden="true" />
              <a
                href={`mailto:${OFFICIAL_CONTACT.email}`}
                className="transition-colors hover:text-[#FFD97A]"
              >
                {OFFICIAL_CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#F5C75E]" aria-hidden="true" />
              <span>{OFFICIAL_CONTACT.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-6">
        <div className="divine-divider mb-6" />
        <p className="text-xs text-[#B69083]">
          © {new Date().getFullYear()} {tf.rights}
        </p>
      </div>
    </footer>
  );
}
