import PageHeader from '@/components/PageHeader';

const T = {
  de: {
    metaTitle: 'Impressum',
    metaDescription: 'Impressum der Bausch & Partners Logistics GmbH, Frankfurt am Main.',
    eyebrow: 'Rechtliches',
    title: 'Impressum',
    b1: 'Angaben gemäß § 5 DDG',
    b2: 'Vertreten durch',
    ceo: 'Geschäftsführer: Maximilian Bausch',
    b3: 'Kontakt',
    phone: 'Telefon',
    email: 'E-Mail',
    b4: 'Registereintrag',
    register: 'Handelsregister: Amtsgericht Frankfurt am Main',
    registerNo: 'Registernummer: HRB 141460',
    b5: 'Umsatzsteuer-Identifikationsnummer',
    vat: 'USt-IdNr. gemäß § 27 a Umsatzsteuergesetz: DE459498652',
    b6: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
    b7: 'Streitschlichtung',
    dispute:
      'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: ',
    disputeEnd:
      '. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
  },
  en: {
    metaTitle: 'Legal Notice',
    metaDescription: 'Legal notice (Impressum) of Bausch & Partners Logistics GmbH, Frankfurt am Main.',
    eyebrow: 'Legal',
    title: 'Legal Notice',
    b1: 'Information pursuant to Section 5 DDG (German Digital Services Act)',
    b2: 'Represented by',
    ceo: 'Managing Director: Maximilian Bausch',
    b3: 'Contact',
    phone: 'Phone',
    email: 'E-mail',
    b4: 'Register entry',
    register: 'Commercial register: Local Court (Amtsgericht) of Frankfurt am Main',
    registerNo: 'Registration number: HRB 141460',
    b5: 'VAT identification number',
    vat: 'VAT ID pursuant to Section 27 a of the German VAT Act: DE459498652',
    b6: 'Responsible for content pursuant to Section 18 (2) MStV',
    b7: 'Dispute resolution',
    dispute:
      'The European Commission provides a platform for online dispute resolution (ODR): ',
    disputeEnd:
      '. We are neither obliged nor willing to participate in dispute resolution proceedings before a consumer arbitration board.',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, robots: { index: false }, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/impressum', languages: { de: '/impressum', en: '/en/impressum', 'x-default': '/impressum' } } };
}

function Block({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 font-serif text-xl font-semibold" style={{ color: 'var(--heading)' }}>{title}</h2>
      <div className="space-y-1 text-[#3a403b]">{children}</div>
    </div>
  );
}

export default function ImpressumPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} />

      <section className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-3xl">
          <Block title={t.b1}>
            <p>Bausch &amp; Partners Logistics GmbH</p>
            <p>Gutleutstraße 98</p>
            <p>60329 Frankfurt am Main</p>
          </Block>

          <Block title={t.b2}>
            <p>{t.ceo}</p>
          </Block>

          <Block title={t.b3}>
            <p>{t.phone}: <a href="tel:+496934878558" className="underline">+49 69 34878558</a></p>
            <p>{t.email}: <a href="mailto:team@bnp-logistics.com" className="underline">team@bnp-logistics.com</a></p>
          </Block>

          <Block title={t.b4}>
            <p>{t.register}</p>
            <p>{t.registerNo}</p>
          </Block>

          <Block title={t.b5}>
            <p>{t.vat}</p>
          </Block>

          <Block title={t.b6}>
            <p>Maximilian Bausch</p>
            <p>Gutleutstraße 98, 60329 Frankfurt am Main</p>
          </Block>

          <Block title={t.b7}>
            <p>
              {t.dispute}
              <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="underline">
                https://ec.europa.eu/consumers/odr/
              </a>
              {t.disputeEnd}
            </p>
          </Block>
        </div>
      </section>
    </main>
  );
}
