import Link from 'next/link';
import { SERVICES, locService } from '@/lib/services';
import { localePath } from '@/lib/i18n';

const GOLD = '#E2C015';

const T = {
  de: {
    licenses: 'Lizenzen & Nachweise',
    euLicense: 'EU-Gemeinschaftslizenz',
    euLicenseDesc: 'Grenzüberschreitender gewerblicher Güterkraftverkehr',
    authority: 'Behörde: Reg.-Präsidium Darmstadt',
    validUntil: 'Gültig bis: 01.06.2036',
    basis: 'Grundlage: VO (EG) 1072/2009',
    services: 'Leistungen',
    contact: 'Kontakt',
    ceo: 'Geschäftsführer: Maximilian Bausch',
    rights: 'Alle Rechte vorbehalten.',
    imprint: 'Impressum',
    privacy: 'Datenschutzerklärung',
  },
  en: {
    licenses: 'Licences & Credentials',
    euLicense: 'EU Community Licence',
    euLicenseDesc: 'Cross-border commercial road haulage',
    authority: 'Authority: Regional Council of Darmstadt',
    validUntil: 'Valid until: 01/06/2036',
    basis: 'Legal basis: Regulation (EC) 1072/2009',
    services: 'Services',
    contact: 'Contact',
    ceo: 'Managing Director: Maximilian Bausch',
    rights: 'All rights reserved.',
    imprint: 'Legal Notice',
    privacy: 'Privacy Policy',
  },
};

function ColHeading({ children }) {
  return (
    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color: GOLD }}>
      {children}
    </h3>
  );
}

export default function Footer({ lang = 'de' }) {
  const t = T[lang] || T.de;

  return (
    <footer style={{ background: '#113B24' }} className="text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3 md:px-12 lg:gap-16">
        {/* Lizenzen & Nachweise */}
        <div>
          <ColHeading>{t.licenses}</ColHeading>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2 font-semibold text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2 4 5v6c0 5 3.4 8.3 8 11 4.6-2.7 8-6 8-11V5z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              {t.euLicense}
            </li>
            <li className="text-white/55">{t.euLicenseDesc}</li>
            <li>{t.authority}</li>
            <li>{t.validUntil}</li>
            <li>{t.basis}</li>
          </ul>
        </div>

        {/* Leistungen */}
        <div>
          <ColHeading>{t.services}</ColHeading>
          <ul className="space-y-2 text-sm text-white/70">
            {SERVICES.map((raw) => {
              const s = locService(raw, lang);
              return (
                <li key={s.slug}>
                  <Link href={localePath(lang, `/leistungen/${s.slug}`)} className="transition-colors hover:text-white">
                    {s.navTitle}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Kontakt */}
        <div>
          <ColHeading>{t.contact}</ColHeading>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Bausch &amp; Partners Logistics GmbH</li>
            <li>{t.ceo}</li>
            <li>Gutleutstraße 98<br />60329 Frankfurt am Main</li>
            <li>
              <a href="tel:+496934878558" className="transition-colors hover:text-white">+49 69 34878558</a>
            </li>
            <li>
              <a href="mailto:team@bnp-logistics.com" className="transition-colors hover:text-white">team@bnp-logistics.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 md:flex-row md:px-12">
          <span>© {new Date().getFullYear()} Bausch &amp; Partners Logistics GmbH. {t.rights}</span>
          <div className="flex gap-6">
            <Link href={localePath(lang, '/impressum')} className="transition-colors hover:text-white">{t.imprint}</Link>
            <Link href={localePath(lang, '/datenschutz')} className="transition-colors hover:text-white">{t.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
