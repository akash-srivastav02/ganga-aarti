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
  messageHint: string;
  layout: 'aarti' | 'puja' | 'paired' | 'rooms';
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
    Enquiry only — confirmation on call / WhatsApp.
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
    messageHint: 'Seating, boat, or any special request.',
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
    messageHint: 'Your sankalp, number of devotees, or any special request.',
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
    messageHint: 'Your group size, preferred time, or any special request.',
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
    messageHint: 'Pickup point, date, passengers, or route.',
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
    formNote: COMMON_NOTE,
    namePlaceholder: 'Your full name',
    phonePlaceholder: 'Your phone number',
    messageHint: 'Number of guests, arrival time, or any special request.',
    layout: 'rooms',
  },
  pinddaan: {
    eyebrow: 'Pitru Pooja & Pind Daan',
    heading: 'Honour your ancestors, seek their blessings.',
    intro:
      'Perform the sacred Pind Daan in Gaya, Varanasi and Prayagraj — guided by an experienced Pandit Ji, with Pind offerings, water prayers, mantras and blessings.',
    contactLines: [
      <>
        <b>
          <a href="tel:+918810701731">+91 88107 01731</a>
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
    messageHint: 'Name and gotra of the person, preferred date, or any special request.',
    layout: 'puja',
  },
};

const ALL_MEMBERS = ['2 Members', '3–4 Members', '5 Members'];
const MEMBERS_COUNT: Record<string, number> = {
  '2 Members': 2,
  '3–4 Members': 4,
  '5 Members': 5,
};

/** Maximum members an item allows, from its name ("… — 2 Members", "… 3–4 Members", "… 5 Members"). */
function maxMembersForItem(item: string): number | null {
  const m = item.match(/(3–4|2|5) Members/);
  if (!m) return null;
  return m[1] === '3–4' ? 4 : Number(m[1]);
}

/** Reject junk numbers: too short/long, all one digit, or an Indian mobile not starting 6–9. */
function phoneError(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15)
    return 'Please enter a valid phone / WhatsApp number (10–15 digits).';
  if (/^(\d)\1+$/.test(digits)) return 'Please enter a real phone / WhatsApp number.';
  if (digits.length === 10 && !/^[6-9]/.test(digits))
    return 'Please enter a valid Indian mobile number (starting 6–9), or a full international number with country code.';
  if (digits.length === 12 && digits.startsWith('91') && !/^[6-9]/.test(digits.slice(2)))
    return 'Please enter a valid Indian mobile number (starting 6–9), or a full international number with country code.';
  return null;
}

const getVal = (id: string): string =>
  (document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value.trim() ?? '';
const getNum = (id: string): number => {
  const v = getVal(id);
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

export default function EnquiryForm({ kind, items }: { kind: EnquiryKind; items: string[] }) {
  const config = CONFIGS[kind];
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ url: string } | null>(null);
  const [memberOptions, setMemberOptions] = useState<string[]>(ALL_MEMBERS);

  /** Keep the members dropdown inside the selected package's limit. */
  const syncMembers = (itemValue: string) => {
    const max = maxMembersForItem(itemValue);
    if (max === null) return;
    const allowed = ALL_MEMBERS.filter((o) => MEMBERS_COUNT[o] <= max);
    setMemberOptions(allowed);
    const sel = document.getElementById('members') as HTMLSelectElement | null;
    if (!sel) return;
    const match = itemValue.match(/(3–4|2|5) Members/);
    if (match && allowed.includes(`${match[1]} Members`)) sel.value = `${match[1]} Members`;
    else if (!allowed.includes(sel.value)) sel.value = allowed[allowed.length - 1];
  };

  useEffect(() => {
    const date = document.getElementById('date') as HTMLInputElement | null;
    const now = new Date();
    if (date)
      date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const checkin = document.getElementById('checkin') as HTMLInputElement | null;
    if (checkin)
      checkin.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return registerSelectItem((value: string) => {
      const sel = document.getElementById('item') as HTMLSelectElement | null;
      if (sel) sel.value = value;
      syncMembers(value);
      // Scroll to the form card itself, so the selected item field is visible (not just the section).
      document.querySelector('.form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        document.getElementById('name')?.focus({ preventScroll: true });
      }, 700);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const item = getVal('item');
    const name = getVal('name');
    const phone = getVal('phone');
    const date = getVal('date');
    const members = getVal('members');
    const message = getVal('message');
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
      today.getDate(),
    ).padStart(2, '0')}`;

    const errs: Record<string, string> = {};
    const first: string[] = [];
    const add = (id: string, msg: string) => {
      errs[id] = msg;
      first.push(id);
    };
    if (!item) add('item', config.itemRequiredMessage);
    if (!name) add('name', 'Please enter your name.');
    const perr = phoneError(phone);
    if (perr) add('phone', perr);
    if (kind === 'rooms') {
      const checkin = getVal('checkin');
      const checkout = getVal('checkout');
      const guests = getNum('guests');
      if (!checkin) add('checkin', 'Please choose your check-in date.');
      else if (checkin < todayStr) add('checkin', 'Please choose today or a future date.');
      if (!checkout) add('checkout', 'Please choose your check-out date.');
      else if (checkin && checkout <= checkin) add('checkout', 'Check-out must be after check-in.');
      if (!guests || guests < 1) add('guests', 'Please tell us how many guests.');
    } else {
      if (!date) add('date', 'Please choose your preferred date.');
      else if (date < todayStr) add('date', 'Please choose today or a future date.');
    }
    if (kind === 'aarti') {
      const max = maxMembersForItem(item);
      if (max !== null && members && MEMBERS_COUNT[members] > max)
        add('members', `This package is for up to ${max} members.`);
    }
    if (kind === 'car') {
      if (!getVal('pickup')) add('pickup', 'Please tell us your pickup point.');
      if (!getNum('passengers') || getNum('passengers') < 1)
        add('passengers', 'Please tell us how many passengers.');
    }
    if (kind === 'temples') {
      if (!getNum('people') || getNum('people') < 1)
        add('people', 'Please tell us how many people.');
    }
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setError(errs[first[0]]);
      document.getElementById(first[0])?.focus({ preventScroll: false });
      return;
    }
    setFieldErrors({});
    setError('');
    const lines = [
      config.greeting,
      '',
      `${config.messageLabel}: ${item}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
    ];
    if (kind === 'rooms') {
      lines.push(`Check-in: ${getVal('checkin')}`);
      lines.push(`Check-out: ${getVal('checkout')}`);
      lines.push(`Guests: ${getNum('guests')}`);
    } else {
      lines.push(`Preferred date: ${date}`);
    }
    if (kind === 'aarti') lines.push(`Number of members: ${members}`);
    if (kind === 'car') {
      lines.push(`Pickup point: ${getVal('pickup')}`);
      lines.push(`Passengers: ${getNum('passengers')}`);
    }
    if (kind === 'temples') lines.push(`Number of people: ${getNum('people')}`);
    if (kind === 'pinddaan') {
      const personName = getVal('personName');
      const gotra = getVal('gotra');
      lines.push(`Place: ${getVal('place')}`);
      if (personName) lines.push(`Person: ${personName}`);
      if (gotra) lines.push(`Gotra: ${gotra}`);
    }
    if (message) lines.push(`Message: ${message}`);
    const url = `https://wa.me/917518966187?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank');
    setSent({ url });
  };

  const resetForm = () => {
    setSent(null);
    setFieldErrors({});
    setError('');
    setMemberOptions(ALL_MEMBERS);
    (document.getElementById('enquiryForm') as HTMLFormElement | null)?.reset();
  };

  const fieldCls = (id: string) => (fieldErrors[id] ? 'field has-error' : 'field');

  const itemField = (
    <div className={fieldCls('item')}>
      <label htmlFor="item">{config.itemLabel} *</label>
      <select
        id="item"
        name="item"
        required
        aria-invalid={Boolean(fieldErrors.item)}
        onChange={(ev) => syncMembers(ev.target.value)}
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
    <div className={fieldCls('name')}>
      <label htmlFor="name">Name *</label>
      <input type="text" autoComplete="name" id="name" name="name" placeholder={config.namePlaceholder} required aria-invalid={Boolean(fieldErrors.name)} />
    </div>
  );

  const phoneField = (
    <div className={fieldCls('phone')}>
      <label htmlFor="phone">Phone / WhatsApp *</label>
      <input type="tel" autoComplete="tel" id="phone" name="phone" placeholder={config.phonePlaceholder} required aria-invalid={Boolean(fieldErrors.phone)} />
    </div>
  );

  const dateField = (
    <div className={fieldCls('date')}>
      <label htmlFor="date">Preferred date *</label>
      <input type="date" id="date" name="date" required aria-invalid={Boolean(fieldErrors.date)} />
    </div>
  );

  const guestsField = (
    <div className={fieldCls('guests')}>
      <label htmlFor="guests">Guests *</label>
      <input type="number" min={1} id="guests" name="guests" placeholder="e.g. 2" required aria-invalid={Boolean(fieldErrors.guests)} />
    </div>
  );

  const checkinField = (
    <div className={fieldCls('checkin')}>
      <label htmlFor="checkin">Check-in date *</label>
      <input type="date" id="checkin" name="checkin" required aria-invalid={Boolean(fieldErrors.checkin)} />
    </div>
  );

  const checkoutField = (
    <div className={fieldCls('checkout')}>
      <label htmlFor="checkout">Check-out date *</label>
      <input type="date" id="checkout" name="checkout" required aria-invalid={Boolean(fieldErrors.checkout)} />
    </div>
  );

  const pickupField = (
    <div className={fieldCls('pickup')}>
      <label htmlFor="pickup">Pickup point *</label>
      <input type="text" id="pickup" name="pickup" placeholder="e.g. Varanasi airport, hotel name" required aria-invalid={Boolean(fieldErrors.pickup)} />
    </div>
  );

  const passengersField = (
    <div className={fieldCls('passengers')}>
      <label htmlFor="passengers">Passengers *</label>
      <input type="number" min={1} id="passengers" name="passengers" placeholder="e.g. 3" required aria-invalid={Boolean(fieldErrors.passengers)} />
    </div>
  );

  const peopleField = (
    <div className={fieldCls('people')}>
      <label htmlFor="people">Number of people *</label>
      <input type="number" min={1} id="people" name="people" placeholder="e.g. 4" required aria-invalid={Boolean(fieldErrors.people)} />
    </div>
  );

  const personNameField = (
    <div className="field">
      <label htmlFor="personName">Name of the person</label>
      <input type="text" id="personName" name="personName" placeholder="For whom the Pind Daan is done (optional)" />
    </div>
  );

  const gotraField = (
    <div className="field">
      <label htmlFor="gotra">Gotra</label>
      <input type="text" id="gotra" name="gotra" placeholder="Gotra (optional)" />
    </div>
  );

  const placeField = (
    <div className="field">
      <label htmlFor="place">Place</label>
      <select id="place" name="place" defaultValue="Varanasi">
        <option value="Gaya">Gaya</option>
        <option value="Varanasi">Varanasi</option>
        <option value="Prayagraj">Prayagraj</option>
      </select>
    </div>
  );

  const messageField = (
    <div className="field">
      <label htmlFor="message">Message (optional)</label>
      <span className="field-hint">{config.messageHint}</span>
      <textarea id="message" name="message" placeholder="Anything we should know?" />
    </div>
  );

  return (
    <section className={config.darkSection ? 'section dark' : 'section'}>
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
          <div className="enquiry-after">
            <h3>What happens next</h3>
            <ul>
              <li>Send the form — it opens WhatsApp with your enquiry filled in.</li>
              <li>We usually reply within 12 hours.</li>
              <li>We confirm your booking on call.</li>
            </ul>
            <p>
              Bookings open 7:00 am to 6:00 pm, 7 days a week.
              <br />
              Contact person: Gaurav Pandey — Reg. No. UDYAM-UP-75-0105673
            </p>
          </div>
          {config.closing ? <p>{config.closing}</p> : null}
        </div>
        <div className="form-card" id="enquire">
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
                  <div className={fieldCls('members')}>
                    <label htmlFor="members">Number of members</label>
                    <select id="members" name="members" aria-invalid={Boolean(fieldErrors.members)}>
                      {memberOptions.map((m) => (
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
            {config.layout === 'rooms' && (
              <>
                <div className="form-row">
                  {itemField}
                  {nameField}
                </div>
                <div className="form-row">
                  {phoneField}
                  {guestsField}
                </div>
                <div className="form-row">
                  {checkinField}
                  {checkoutField}
                </div>
              </>
            )}
            {kind === 'car' && (
              <div className="form-row">
                {pickupField}
                {passengersField}
              </div>
            )}
            {kind === 'temples' && peopleField}
            {kind === 'pinddaan' && (
              <>
                <div className="form-row">
                  {personNameField}
                  {gotraField}
                </div>
                {placeField}
              </>
            )}
            {messageField}
            <div role="alert" className={error ? 'form-error show' : 'form-error'}>{error}</div>
            {sent ? (
              <div className="sent-box" role="status">
                <p>
                  <b>WhatsApp has opened. Press send there to finish.</b>
                </p>
                <p>Your enquiry is filled in — just press send in WhatsApp.</p>
                <a className="btn-outline" href={sent.url} target="_blank" rel="noopener">
                  Open WhatsApp again
                </a>
                <button type="button" className="link-btn" onClick={resetForm}>
                  Make another enquiry
                </button>
              </div>
            ) : (
              <div className="form-actions">
                <button type="submit" className="btn">
                  {config.submitLabel}
                </button>
                <p className="form-alt-line">
                  Prefer to talk? <a href="tel:+917518966187">Call +91 75189 66187</a> or{' '}
                  <a href="https://wa.me/917518966187" target="_blank" rel="noopener">
                    chat on WhatsApp
                  </a>
                  .
                </p>
              </div>
            )}
            <p className="form-note">{config.formNote}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
