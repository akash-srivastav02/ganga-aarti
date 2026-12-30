'use client';

import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { registerSelectItem } from '../lib/enquiry';

export type EnquiryKind = 'aarti' | 'puja' | 'temples' | 'car' | 'rooms' | 'pinddaan';

interface EnquiryConfig {
  eyebrow: string;
  heading: ReactNode;
  intro: string;
  contactLines: ReactNode[];
  closing?: string;
  darkSection: boolean;
  formTitle: ReactNode;
  formSub: string;
  itemLabel: string;
  itemPlaceholder: string;
  itemRequiredMessage: string;
  greeting: string;
  messageLabel: string;
  submitLabel: string;
  formNote: ReactNode;
  namePlaceholder: string;
  phonePlaceholder: string;
  messagePlaceholder: string;
  layout: 'aarti' | 'puja' | 'paired';
  membersOptions?: string[];
}

const PHONE_LINK = (
  <a href="tel:+917518966187">+91 75189 66187</a>
);

const EMAIL_LINK = (
  <a href="mailto:booking.gangaaarti@gmail.com">booking.gangaaarti@gmail.com</a>
);

const CONTACT_LINE = (
  <>
    {PHONE_LINK} &nbsp;•&nbsp; {EMAIL_LINK}
  </>
);

const COMMON_NOTE = (
  <>
    No online payment. Enquiry only — confirmation on call / WhatsApp.
    <br />
    We usually reply within 12 hours.
  </>
);

const CONFIGS: Record<EnquiryKind, EnquiryConfig> = {
  aarti: {
    eyebrow: 'Booking Enquiry',
    heading: 'Enquire about the Ganga Aarti',
    intro:
      'Share your date and group size — we will confirm availability, seating or boat options on WhatsApp or call.',
    contactLines: [
      <>
        {PHONE_LINK}
        <br />
        Call or WhatsApp, 7 am – 6 pm
      </>,
      <>
        {EMAIL_LINK}
        <br />
        Email us for bookings
      </>,
      <>
        <b>Evening Aarti</b>
        <br />
        Daily at sunset, Dashashwamedh Ghat
      </>,
    ],
    darkSection: false,
    formTitle: null,
    formSub: 'Fill this quick form — we will reply on WhatsApp.',
    itemLabel: 'Package',
    itemPlaceholder: 'Select a package',
    itemRequiredMessage: 'Please choose a package.',
    greeting: 'Hello, I would like to enquire about the Ganga Aarti.',
    messageLabel: 'Package',
    submitLabel: 'Send Enquiry on WhatsApp →',
    formNote: COMMON_NOTE,
    namePlaceholder: 'Your full name',
    phonePlaceholder: 'Your mobile number',
    messagePlaceholder: 'Tell us about your plan — seating, boat, special request...',
    layout: 'aarti',
    membersOptions: ['2 Members', '3–4 Members', '5 Members'],
  },
  puja: {
    eyebrow: 'Sacred Pujas',
    heading: 'Let us arrange your sacred moment in Kashi.',
    intro:
      'Share your details and our Kashi team will connect you on WhatsApp to confirm the priest, samagri and exact timing.',
    contactLines: [
      <>
        <b>Verified Local Priests</b>
        <br />
        Experienced in temple vidhi
      </>,
      <>
        <b>Complete Samagri</b>
        <br />
        Flowers, kalash &amp; puja essentials
      </>,
      <>
        <b>On-ground Support</b>
        <br />
        Kashi team available throughout
      </>,
      CONTACT_LINE,
    ],
    closing: '॥ हर हर महादेव ॥',
    darkSection: false,
    formTitle: (
      <>
        Enquire about a <em>puja</em>
      </>
    ),
    formSub: 'Fill this quick form — we will reply on WhatsApp.',
    itemLabel: 'Puja',
    itemPlaceholder: 'Select a puja',
    itemRequiredMessage: 'Please choose a puja.',
    greeting: 'Hello, I would like to enquire about a puja.',
    messageLabel: 'Puja',
    submitLabel: 'Send Enquiry on WhatsApp →',
    formNote: COMMON_NOTE,
    namePlaceholder: 'Your full name',
    phonePlaceholder: '+91',
    messagePlaceholder:
      'Tell us about your sankalp, number of devotees, or any special request (optional)...',
    layout: 'puja',
  },
  temples: {
    eyebrow: 'Plan Your Darshan',
    heading: (
      <>
        Your darshan,
        <br />
        arranged with care.
      </>
    ),
    intro:
      'From early morning aarti to evening visits — we help you choose the right time, route and guide for each temple.',
    contactLines: [
      <>
        <b>Local host</b> for smooth entry &amp; guidance
      </>,
      <>
        <b>Exact timings</b> shared in advance
      </>,
      <>
        <b>Respectful, personal</b> and hassle-free
      </>,
      CONTACT_LINE,
    ],
    closing: '॥ हर हर महादेव ॥',
    darkSection: false,
    formTitle: (
      <>
        Enquire about a <em>temple visit</em>
      </>
    ),
    formSub: 'Share your details — we will confirm timings, guide and route on WhatsApp.',
    itemLabel: 'Temple',
    itemPlaceholder: 'Select a temple',
    itemRequiredMessage: 'Please choose a temple.',
    greeting: 'Hello, I would like to enquire about a temple visit.',
    messageLabel: 'Temple',
    submitLabel: 'Send Enquiry on WhatsApp →',
    formNote: COMMON_NOTE,
    namePlaceholder: 'Your full name',
    phonePlaceholder: 'e.g. 98765 43210',
    messagePlaceholder: 'Tell us your group size, preferred time, or any special request...',
    layout: 'paired',
  },
  car: {
    eyebrow: 'Plan Your Trip',
    heading: (
      <>
        Enquire about a{' '}
        <em style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>car</em>
      </>
    ),
    intro:
      'Share your date and route — we will confirm availability and pickup details on WhatsApp within 12 hours.',
    contactLines: [
      <>
        <b>Airport, station &amp; hotel</b> pickup
      </>,
      <>
        <b>Kashi Vishwanath, Sarnath</b> &amp; day tours
      </>,
      <>
        <b>Experienced local drivers</b> who know every ghat &amp; lane
      </>,
      CONTACT_LINE,
    ],
    darkSection: true,
    formTitle: null,
    formSub: 'Share your details — we will confirm the driver and timings.',
    itemLabel: 'Car',
    itemPlaceholder: 'Select a car',
    itemRequiredMessage: 'Please choose a car.',
    greeting: 'Hello, I would like to enquire about a car.',
    messageLabel: 'Car',
    submitLabel: 'Send Enquiry on WhatsApp',
    formNote: (
      <>
        No advance needed to enquire. We confirm on WhatsApp.
        <br />
        We usually reply within 12 hours.
      </>
    ),
    namePlaceholder: 'Your name',
    phonePlaceholder: '+91',
    messagePlaceholder: 'e.g. Airport pickup on 12 May, 2 passengers, Sarnath visit...',
    layout: 'paired',
  },
  rooms: {
    eyebrow: 'Handpicked Stays',
    heading: (
      <>
        Enquire about a{' '}
        <em style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>room</em>
      </>
    ),
    intro:
      'Share your dates and we will check availability and confirm the best option for your stay in Varanasi.',
    contactLines: [
      <>
        <b>{PHONE_LINK}</b>
        <br />
        Call for quick help
      </>,
      <>
        <b>Response</b> within 12 hours
      </>,
      <>
        <b>Near Kashi Vishwanath</b> &amp; Ghats
      </>,
    ],
    darkSection: true,
    formTitle: null,
    formSub: 'Share your details — we will confirm availability and the best option.',
    itemLabel: 'Room',
    itemPlaceholder: 'Select a room',
    itemRequiredMessage: 'Please choose a room.',
    greeting: 'Hello, I would like to enquire about a room.',
    messageLabel: 'Room',
    submitLabel: 'Send Enquiry on WhatsApp',
    formNote: (
      <>
        No online payment. Enquiry only — confirmation on call / WhatsApp.
        <br />
        We usually reply within 12 hours. 24x7 local support in Varanasi.
      </>
    ),
    namePlaceholder: 'Your full name',
    phonePlaceholder: 'Your phone number',
    messagePlaceholder:
      'Tell us about your stay — number of guests, arrival time, special request (optional)...',
    layout: 'paired',
  },
  pinddaan: {
    eyebrow: 'Pitru Pooja & Pind Daan',
    heading: 'Honour your ancestors, seek their blessings.',
    intro:
      'Perform the sacred Pind Daan in Gaya, Varanasi and Prayagraj — guided by an experienced Pandit Ji, with Pind offerings, water prayers, mantras and blessings.',
    contactLines: [
      <>
        <b>
          <a href="tel:8810701731">88107 01731</a>
        </b>
        <br />
        For bookings &amp; enquiries
      </>,
      <>
        <b>Gaya – Varanasi – Prayagraj</b>
        <br />
        Performed at holy places
      </>,
      CONTACT_LINE,
    ],
    closing: '॥ हर हर महादेव ॥',
    darkSection: false,
    formTitle: (
      <>
        Enquire about <em>Pind Daan</em>
      </>
    ),
    formSub: 'Share your details — we will confirm the pandit, date and arrangements on WhatsApp.',
    itemLabel: 'Service',
    itemPlaceholder: 'Select a service',
    itemRequiredMessage: 'Please choose a service.',
    greeting: 'Hello, I would like to enquire about Pitru Pooja / Pind Daan.',
    messageLabel: 'Service',
    submitLabel: 'Send Enquiry on WhatsApp →',
    formNote: COMMON_NOTE,
    namePlaceholder: 'Your full name',
    phonePlaceholder: '+91',
    messagePlaceholder:
      'Name & gotra of the person, preferred date, or any special request (optional)...',
    layout: 'puja',
  },
};

export default function EnquiryForm({ kind, items }: { kind: EnquiryKind; items: string[] }) {
  const config = CONFIGS[kind];
  const [error, setError] = useState('');

  useEffect(() => {
    const date = document.getElementById('date') as HTMLInputElement | null;
    const now = new Date();
    if (date)
      date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return registerSelectItem((value: string) => {
      const sel = document.getElementById('item') as HTMLSelectElement | null;
      if (sel) sel.value = value;
      const members = document.getElementById('members') as HTMLSelectElement | null;
      const match = value.match(/(3–4|2|5) Members/);
      if (members && match) members.value = `${match[1]} Members`;
      document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        document.getElementById('name')?.focus({ preventScroll: true });
      }, 700);
    });
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const item = (document.getElementById('item') as HTMLSelectElement | null)?.value ?? '';
    const name = (document.getElementById('name') as HTMLInputElement | null)?.value.trim() ?? '';
    const phone = (document.getElementById('phone') as HTMLInputElement | null)?.value.trim() ?? '';
    const date = (document.getElementById('date') as HTMLInputElement | null)?.value ?? '';
    const members =
      (document.getElementById('members') as HTMLSelectElement | null)?.value ?? '';
    const message =
      (document.getElementById('message') as HTMLTextAreaElement | null)?.value.trim() ?? '';
    const digits = phone.replace(/\D/g, '');
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
      today.getDate(),
    ).padStart(2, '0')}`;
    let msg = '';
    if (!item) msg = config.itemRequiredMessage;
    else if (!name) msg = 'Please enter your name.';
    else if (digits.length < 10 || digits.length > 15)
      msg = 'Please enter a valid phone / WhatsApp number (10–15 digits).';
    else if (!date) msg = 'Please choose your preferred date.';
    else if (date < todayStr) msg = 'Please choose today or a future date.';
    if (msg) {
      setError(msg);
      return;
    }
    setError('');
    const lines = [
      config.greeting,
      '',
      `${config.messageLabel}: ${item}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred date: ${date}`,
    ];
    if (kind === 'aarti') lines.push(`Number of members: ${members}`);
    if (message) lines.push(`Message: ${message}`);
    const url = `https://wa.me/917518966187?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank');
  };

  const itemField = (
    <div className="field">
      <label htmlFor="item">{config.itemLabel} *</label>
      <select
        id="item"
        name="item"
        required
        onChange={(ev) => {
          const m = ev.target.value.match(/(3–4|2|5) Members/);
          const sel = document.getElementById('members') as HTMLSelectElement | null;
          if (sel && m) sel.value = `${m[1]} Members`;
        }}
      >
        <option value="">{config.itemPlaceholder}</option>
        {items.map((it) => (
          <option key={it} value={it}>
            {it}
          </option>
        ))}
      </select>
    </div>
  );

  const nameField = (
    <div className="field">
      <label htmlFor="name">Name *</label>
      <input type="text" autoComplete="name" id="name" name="name" placeholder={config.namePlaceholder} required />
    </div>
  );

  const phoneField = (
    <div className="field">
      <label htmlFor="phone">Phone / WhatsApp *</label>
      <input type="tel" autoComplete="tel" id="phone" name="phone" placeholder={config.phonePlaceholder} required />
    </div>
  );

  const dateField = (
    <div className="field">
      <label htmlFor="date">Preferred date *</label>
      <input type="date" id="date" name="date" required />
    </div>
  );

  const messageField = (
    <div className="field">
      <label htmlFor="message">Message (optional)</label>
      <textarea id="message" name="message" placeholder={config.messagePlaceholder} />
    </div>
  );

  return (
    <section className={config.darkSection ? 'section dark' : 'section'} id="enquire">
      <div className="wrap enquiry-grid">
        <div className="enquiry-info">
          <p className="eyebrow">{config.eyebrow}</p>
          <h2>{config.heading}</h2>
          <p>{config.intro}</p>
          <div className="contact-lines">
            {config.contactLines.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
          {config.closing ? <p>{config.closing}</p> : null}
        </div>
        <div className="form-card">
          {config.formTitle ? <h3>{config.formTitle}</h3> : null}
          <p className="form-sub">{config.formSub}</p>
          <form id="enquiryForm" noValidate onSubmit={handleSubmit}>
            {config.layout === 'aarti' && (
              <>
                {itemField}
                <div className="form-row">
                  {nameField}
                  {phoneField}
                </div>
                <div className="form-row">
                  {dateField}
                  <div className="field">
                    <label htmlFor="members">Number of members</label>
                    <select id="members" name="members">
                      {config.membersOptions?.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}
            {config.layout === 'puja' && (
              <>
                {itemField}
                <div className="form-row">
                  {nameField}
                  {phoneField}
                </div>
                {dateField}
              </>
            )}
            {config.layout === 'paired' && (
              <>
                <div className="form-row">
                  {itemField}
                  {nameField}
                </div>
                <div className="form-row">
                  {phoneField}
                  {dateField}
                </div>
              </>
            )}
            {messageField}
            <div role="alert" className={error ? 'form-error show' : 'form-error'}>{error}</div>
            <div className="form-actions">
              <button type="submit" className="btn">
                {config.submitLabel}
              </button>
              <div className="form-alt">
                <a
                  className="btn-outline"
                  href="https://wa.me/917518966187"
                  target="_blank"
                  rel="noopener"
                >
                  Chat on WhatsApp
                </a>
                <a className="btn-outline" href="tel:+917518966187">
                  Call +91 75189 66187
                </a>
              </div>
            </div>
            <p className="form-note">{config.formNote}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
