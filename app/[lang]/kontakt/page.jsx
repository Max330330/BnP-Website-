import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';

const GREEN = '#113B24';
const GOLD = '#E2C015';

const T = {
  de: {
    metaTitle: 'Kontakt & Angebot anfragen',
    metaDescription:
      'Fordern Sie unverbindlich ein Angebot an oder kontaktieren Sie Bausch & Partners Logistics in Frankfurt am Main – telefonisch, per E-Mail oder über das Anfrageformular.',
    eyebrow: 'Kontakt',
    title: 'Angebot anfragen',
    subtitle:
      'Schildern Sie uns Ihren Transportbedarf – wir erstellen Ihnen ein unverbindliches Angebot und melden uns kurzfristig zurück.',
    reachUs: 'So erreichen Sie uns',
    address: 'Anschrift',
    phone: 'Telefon',
    email: 'E-Mail',
    callBox:
      'Lieber direkt sprechen? Rufen Sie uns an – wir beraten Sie persönlich zu Verkehrsträger, Laufzeit und Konditionen.',
  },
  en: {
    metaTitle: 'Contact & Request a Quote',
    metaDescription:
      'Request a non-binding quote or contact Bausch & Partners Logistics in Frankfurt am Main – by phone, e-mail or via the enquiry form.',
    eyebrow: 'Contact',
    title: 'Request a quote',
    subtitle:
      'Tell us about your transport needs – we will prepare a non-binding quote and get back to you shortly.',
    reachUs: 'How to reach us',
    address: 'Address',
    phone: 'Phone',
    email: 'E-mail',
    callBox:
      'Prefer to talk directly? Give us a call – we will personally advise you on transport mode, transit time and terms.',
  },
};

export function generateMetadata({ params }) {
  const t = T[params.lang === 'en' ? 'en' : 'de'];
  return { title: t.metaTitle, description: t.metaDescription, alternates: { canonical: (params.lang === 'en' ? '/en' : '') + '/kontakt', languages: { de: '/kontakt', en: '/en/kontakt', 'x-default': '/kontakt' } } };
}

function ContactItem({ label, children }) {
  return (
    <div>
      <div className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--gold-ink)' }}>{label}</div>
      <div className="mt-1 text-[#3a403b]">{children}</div>
    </div>
  );
}

export default function KontaktPage({ params }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const t = T[lang];

  return (
    <main>
      <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* Kontaktdaten */}
          <Reveal>
            <div>
              <h2 className="mb-6 font-serif text-2xl font-semibold" style={{ color: 'var(--heading)' }}>
                {t.reachUs}
              </h2>
              <div className="space-y-6">
                <ContactItem label={t.address}>
                  Bausch &amp; Partners Logistics GmbH<br />
                  Gutleutstraße 98<br />
                  60329 Frankfurt am Main
                </ContactItem>
                <ContactItem label={t.phone}>
                  <a href="tel:+496934878558" className="hover:underline">+49 69 34878558</a>
                </ContactItem>
                <ContactItem label={t.email}>
                  <a href="mailto:team@bnp-logistics.com" className="hover:underline">team@bnp-logistics.com</a>
                </ContactItem>
              </div>

              <div className="mt-8 rounded-xl p-6" style={{ background: 'var(--surface)' }}>
                <p className="text-sm text-[#4b524d]">
                  {t.callBox}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Formular */}
          <Reveal delay={0.1}>
            <ContactForm lang={lang} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
