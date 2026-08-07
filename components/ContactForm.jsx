'use client';

import { useState } from 'react';

const GREEN = '#113B24';
const GOLD = '#E2C015';

// Angebotsanfrage-Formular gemäß Briefing (Abschnitt 8).
// Versand: ist NEXT_PUBLIC_FORM_ENDPOINT gesetzt (z. B. Formspree), wird dorthin
// gepostet. Andernfalls fällt das Formular auf einen vorausgefüllten mailto-Link
// an team@bnp-logistics.com zurück.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';
const MAIL_TO = 'team@bnp-logistics.com';

const T = {
  de: {
    modes: ['Land', 'See', 'Luft'],
    name: 'Name *',
    firma: 'Firma',
    email: 'E-Mail *',
    telefon: 'Telefon',
    abholung: 'Abhol-Ort / Land',
    lieferung: 'Liefer-Ort / Land',
    mode: 'Verkehrsträger',
    modePlaceholder: 'Bitte wählen',
    termin: 'Wunschtermin',
    ladung: 'Ladung / Maße / Gewicht',
    ladungPlaceholder: 'z. B. 2 Paletten, 1,2 × 0,8 m, 600 kg',
    nachricht: 'Nachricht',
    privacy1: 'Ich habe die',
    privacyLink: 'Datenschutzerklärung',
    privacy2: 'gelesen und stimme der Verarbeitung meiner Daten zur Bearbeitung der Anfrage zu. *',
    honeypot: 'Bitte dieses Feld leer lassen',
    submit: 'Angebot anfragen',
    sending: 'Wird gesendet …',
    required: '* Pflichtfelder',
    thanksTitle: 'Vielen Dank für Ihre Anfrage!',
    thanksText: 'Wir haben Ihre Angaben erhalten und melden uns kurzfristig bei Ihnen.',
    errorText: 'Beim Versand ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie an',
    errName: 'Bitte geben Sie Ihren Namen an.',
    errEmail: 'Bitte geben Sie Ihre E-Mail-Adresse an.',
    errEmailFormat: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
    errPrivacy: 'Bitte bestätigen Sie die Datenschutzerklärung, damit wir Ihre Anfrage bearbeiten dürfen.',
    mailSubject: 'Angebotsanfrage über bnp-logistics.com',
    subjectPrefix: 'Angebotsanfrage von',
    bodyLabels: {
      name: 'Name', firma: 'Firma', email: 'E-Mail', telefon: 'Telefon',
      abholung: 'Abhol-Ort/Land', lieferung: 'Liefer-Ort/Land', mode: 'Verkehrsträger',
      ladung: 'Ladung/Maße/Gewicht', termin: 'Wunschtermin', nachricht: 'Nachricht',
    },
  },
  en: {
    modes: ['Road', 'Sea', 'Air'],
    name: 'Name *',
    firma: 'Company',
    email: 'E-mail *',
    telefon: 'Phone',
    abholung: 'Pickup location / country',
    lieferung: 'Delivery location / country',
    mode: 'Transport mode',
    modePlaceholder: 'Please select',
    termin: 'Preferred date',
    ladung: 'Cargo / dimensions / weight',
    ladungPlaceholder: 'e.g. 2 pallets, 1.2 × 0.8 m, 600 kg',
    nachricht: 'Message',
    privacy1: 'I have read the',
    privacyLink: 'privacy policy',
    privacy2: 'and consent to the processing of my data for the purpose of handling this enquiry. *',
    honeypot: 'Please leave this field empty',
    submit: 'Request a quote',
    sending: 'Sending …',
    required: '* Required fields',
    thanksTitle: 'Thank you for your enquiry!',
    thanksText: 'We have received your details and will get back to you shortly.',
    errorText: 'An error occurred while sending. Please try again or write to',
    errName: 'Please enter your name.',
    errEmail: 'Please enter your e-mail address.',
    errEmailFormat: 'Please enter a valid e-mail address.',
    errPrivacy: 'Please confirm the privacy policy so that we may process your enquiry.',
    mailSubject: 'Quote request via bnp-logistics.com',
    subjectPrefix: 'Quote request from',
    bodyLabels: {
      name: 'Name', firma: 'Company', email: 'E-mail', telefon: 'Phone',
      abholung: 'Pickup location/country', lieferung: 'Delivery location/country', mode: 'Transport mode',
      ladung: 'Cargo/dimensions/weight', termin: 'Preferred date', nachricht: 'Message',
    },
  },
};

// text-base auf Mobil: unter 16px zoomt iOS Safari beim Fokussieren automatisch in die Seite
const inputClass =
  'w-full rounded-md border border-black/10 bg-white px-4 py-2.5 text-base outline-none transition-colors focus:border-[#113B24] sm:text-sm';
const labelClass = 'mb-1.5 block text-sm font-medium text-[#1f2421]';

export default function ContactForm({ lang = 'de' }) {
  const t = T[lang] || T.de;
  const prefix = lang === 'en' ? '/en' : '';
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '',
    firma: '',
    email: '',
    telefon: '',
    abholung: '',
    lieferung: '',
    mode: '',
    ladung: '',
    termin: '',
    nachricht: '',
    datenschutz: false,
    _gotcha: '', // Honeypot: bleibt bei echten Besuchern leer, Bots füllen es aus
  });

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    // Fehlermeldung des Feldes beim Korrigieren sofort ausblenden
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t.errName;
    if (!form.email.trim()) next.email = t.errEmail;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = t.errEmailFormat;
    if (!form.datenschutz) next.datenschutz = t.errPrivacy;
    return next;
  };

  const buildBody = () => {
    const L = t.bodyLabels;
    return [
      `${L.name}: ${form.name}`,
      `${L.firma}: ${form.firma}`,
      `${L.email}: ${form.email}`,
      `${L.telefon}: ${form.telefon}`,
      `${L.abholung}: ${form.abholung}`,
      `${L.lieferung}: ${form.lieferung}`,
      `${L.mode}: ${form.mode}`,
      `${L.ladung}: ${form.ladung}`,
      `${L.termin}: ${form.termin}`,
      '',
      `${L.nachricht}:`,
      form.nachricht,
    ].join('\n');
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      // erstes fehlerhaftes Feld in den Blick rücken
      const firstKey = ['name', 'email', 'datenschutz'].find((k) => next[k]);
      document.getElementById(firstKey)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Honeypot ausgefüllt → Bot: still „erfolgreich" beenden, nichts senden
    if (form._gotcha) {
      setStatus('sent');
      return;
    }

    // Ohne konfigurierten Endpunkt: mailto-Fallback
    if (!ENDPOINT) {
      const subject = encodeURIComponent(t.mailSubject);
      const body = encodeURIComponent(buildBody());
      window.location.href = `mailto:${MAIL_TO}?subject=${subject}&body=${body}`;
      setStatus('sent');
      return;
    }

    try {
      setStatus('sending');
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `${t.subjectPrefix} ${form.name.trim()}${form.firma ? ` (${form.firma.trim()})` : ''}`,
        }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="rounded-xl border border-black/5 bg-[#f7f8f6] p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: GOLD }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-semibold" style={{ color: 'var(--heading)' }}>
          {t.thanksTitle}
        </h3>
        <p className="text-sm text-[#4b524d]">
          {t.thanksText}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-black/5 bg-white p-6 md:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">{t.name}</label>
          <input
            id="name"
            required
            aria-invalid={!!errors.name}
            className={inputClass}
            style={errors.name ? { borderColor: '#dc2626' } : undefined}
            value={form.name}
            onChange={update('name')}
          />
          {errors.name ? <p className="mt-1.5 text-xs text-red-600">{errors.name}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="firma">{t.firma}</label>
          <input id="firma" className={inputClass} value={form.firma} onChange={update('firma')} />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">{t.email}</label>
          <input
            id="email"
            type="email"
            required
            aria-invalid={!!errors.email}
            className={inputClass}
            style={errors.email ? { borderColor: '#dc2626' } : undefined}
            value={form.email}
            onChange={update('email')}
          />
          {errors.email ? <p className="mt-1.5 text-xs text-red-600">{errors.email}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="telefon">{t.telefon}</label>
          <input id="telefon" type="tel" className={inputClass} value={form.telefon} onChange={update('telefon')} />
        </div>
        <div>
          <label className={labelClass} htmlFor="abholung">{t.abholung}</label>
          <input id="abholung" className={inputClass} value={form.abholung} onChange={update('abholung')} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lieferung">{t.lieferung}</label>
          <input id="lieferung" className={inputClass} value={form.lieferung} onChange={update('lieferung')} />
        </div>
        <div>
          <label className={labelClass} htmlFor="mode">{t.mode}</label>
          <select id="mode" className={inputClass} value={form.mode} onChange={update('mode')}>
            <option value="">{t.modePlaceholder}</option>
            {t.modes.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="termin">{t.termin}</label>
          <input id="termin" type="date" className={inputClass} value={form.termin} onChange={update('termin')} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="ladung">{t.ladung}</label>
          <input id="ladung" className={inputClass} value={form.ladung} onChange={update('ladung')} placeholder={t.ladungPlaceholder} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="nachricht">{t.nachricht}</label>
          <textarea id="nachricht" rows={4} className={inputClass} value={form.nachricht} onChange={update('nachricht')} />
        </div>
      </div>

      {/* Honeypot: für Menschen unsichtbar, Bots füllen es aus → Anfrage wird verworfen */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}>
        <label htmlFor="_gotcha">{t.honeypot}</label>
        <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={update('_gotcha')} />
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-[#4b524d]">
        <input
          id="datenschutz"
          type="checkbox"
          required
          aria-invalid={!!errors.datenschutz}
          checked={form.datenschutz}
          onChange={update('datenschutz')}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#113B24]"
        />
        <span>
          {t.privacy1}{' '}
          <a href={`${prefix}/datenschutz`} className="font-medium underline" style={{ color: 'var(--heading)' }}>
            {t.privacyLink}
          </a>{' '}
          {t.privacy2}
        </span>
      </label>
      {errors.datenschutz ? <p className="mt-1.5 text-xs text-red-600">{errors.datenschutz}</p> : null}

      {status === 'error' ? (
        <p className="mt-4 text-sm text-red-600">
          {t.errorText}{' '}
          <a href={`mailto:${MAIL_TO}`} className="underline">{MAIL_TO}</a>.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 w-full rounded-md px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
        style={{ background: GOLD, color: GREEN }}
      >
        {status === 'sending' ? t.sending : t.submit}
      </button>
      <p className="mt-3 text-xs text-[#6b6f6c]">{t.required}</p>
    </form>
  );
}
