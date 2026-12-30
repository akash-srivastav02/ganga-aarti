import Link from 'next/link';

const FB_URL = 'https://www.facebook.com/gaurav.gauravpandey.73';
const IG_URL = 'https://www.instagram.com/pandit_gaurav_pandey_/';

export default function Footer() {
  return (
    <footer className="new-footer">
      {/* CTA band */}
      <div className="foot-cta">
        <div className="wrap foot-cta-inner">
          <div className="foot-cta-text">
            <p className="foot-cta-eyebrow">✦ &nbsp;Dashashwamedh Ghat &nbsp;•&nbsp; Varanasi</p>
            <h2>
              Experience the Divine <em>Ganga Aarti</em>
            </h2>
            <p>Enquire now — we confirm your booking on call.</p>
          </div>
          <Link className="foot-cta-btn" href="/#enquire">
            Enquire Now →
          </Link>
        </div>
      </div>

      {/* Main columns */}
      <div className="wrap foot-grid">
        <div className="foot-col foot-about">
          <h3>About Us</h3>
          <p>
            Ganga Aarti plays a key role in connecting the devotees with the Avimukta Kashi
            Kshetra and facilitating to them the Worship, Puja, Yatra, and seeing the holly ganga
            aarti.
          </p>
          <div className="foot-social-row">
            <a
              href={FB_URL}
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              className="foot-social"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.6V3.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.6H7.5V13h2.8v8h3.2z" />
              </svg>
            </a>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="foot-social"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.2" cy="6.8" r="1.4" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="foot-col" aria-label="Explore">
          <h3>Explore</h3>
          <Link href="/">
            <span className="om">ॐ</span>Home
          </Link>
          <Link href="/about">
            <span className="om">ॐ</span>About
          </Link>
          <Link href="/gallery">
            <span className="om">ॐ</span>Gallery
          </Link>
          <Link href="/puja">
            <span className="om">ॐ</span>Pujas
          </Link>
          <Link href="/temples">
            <span className="om">ॐ</span>Temples
          </Link>
          <Link href="/book-a-car">
            <span className="om">ॐ</span>Book a Car
          </Link>
          <Link href="/rooms-suites">
            <span className="om">ॐ</span>Rooms &amp; Suites
          </Link>
          <Link href="/pind-daan">
            <span className="om">ॐ</span>Pind Daan
          </Link>
        </nav>

        <nav className="foot-col" aria-label="Our Services">
          <h3>Our Services</h3>
          <Link href="/puja">
            <span className="om">ॐ</span>Pujas
          </Link>
          <Link href="/temples">
            <span className="om">ॐ</span>Temples
          </Link>
          <Link href="/book-a-car">
            <span className="om">ॐ</span>Book a Car
          </Link>
          <Link href="/rooms-suites">
            <span className="om">ॐ</span>Rooms &amp; Suites
          </Link>
          <Link href="/#packages">
            <span className="om">ॐ</span>Boat Booking
          </Link>
          <Link href="/pind-daan">
            <span className="om">ॐ</span>Pind Daan
          </Link>
        </nav>

        <div className="foot-col foot-contact">
          <h3>Contact</h3>
          <p>
            <span className="foot-ico">✦</span>Gaurav Pandey, Varanasi, Uttar Pradesh, India
          </p>
          <p>
            <span className="foot-ico">☎</span>
            <a href="tel:+917518966187">+91 75189 66187</a>
          </p>
          <p>
            <span className="foot-ico">☎</span>
            <a href="tel:8810701731">88107 01731</a>
          </p>
          <p>
            <span className="foot-ico">✉</span>
            <a href="mailto:booking.gangaaarti@gmail.com">booking.gangaaarti@gmail.com</a>
          </p>
          <p>Reg. No. UDYAM-UP-75-0105673</p>
          <p className="timing">
            <span className="foot-ico">✦</span>Open 7 days a week
          </p>
          <p className="timing">
            <span className="foot-ico">✦</span>Bookings 7:00 am to 6:00 pm
          </p>
        </div>
      </div>

      {/* Map strip */}
      <div className="wrap foot-map-strip">
        <iframe
          title="Map — Sonarpura, Varanasi"
          src="https://www.google.com/maps?q=Sonarpura,+Varanasi,+Uttar+Pradesh,+India&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="foot-map"
        />
      </div>

      {/* Bottom bar */}
      <div className="foot-bar">
        <div className="wrap foot-bar-inner">
          <p className="foot-copy">
            COPYRIGHT © GANGA AARTI - <span className="foot-year">2023</span>
          </p>
          <div className="foot-logo-panel">
            <span>GangaAarti</span>
          </div>
          <div className="foot-right">
            <span className="counter" aria-label="Visitor count 10017">
              <span>1</span>
              <span>0</span>
              <span>0</span>
              <span>1</span>
              <span>7</span>
            </span>
          </div>
        </div>
        <p className="foot-note">✦ &nbsp;No payment online — enquire only</p>
      </div>
    </footer>
  );
}
