import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EnquireButton from '../components/EnquireButton';
import EnquiryForm from '../components/EnquiryForm';
import { BASE_PATH } from '../lib/base-path';

export const metadata: Metadata = {
  title: 'Evening Ganga Aarti in Varanasi | Ganga Aarti',
  description:
    'Book the evening Ganga Aarti at Dashashwamedh Ghat, Varanasi — reserved front seats and private boats. Enquire on WhatsApp or call +91 75189 66187.',
};

const AARTI_ITEMS = [
  'Ganga Aarti Front Seat — 2 Members',
  'Ganga Aarti Front Seat — 5 Members',
  'Private Boat Booking — Ganga Aarti, 3–4 Members',
];

export default function HomePage() {
  return (
    <>
      <Header active="aarti" />

      <main>
        {/* HERO */}
        <section className="hero">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/ganga-aarti.jpg`}
            alt="Evening Ganga Aarti at Dashashwamedh Ghat, Varanasi"
          />
          <div className="hero-inner">
            <div className="wrap">
              <p className="hero-eyebrow">Dashashwamedh Ghat &nbsp;•&nbsp; Varanasi</p>
              <h1>
                <span className="english">
                  Evening Ganga Aarti at
                  <br />
                  <em>Dashashwamedh Ghat</em>
                </span>
              </h1>
              <p className="lead">
                Every evening at sunset —{' '}
                <strong>about 6 PM in winter, 7 PM in summer</strong>. Reserved front-row seats on
                the ghat, or your own private boat on the river.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#enquire">
                  Book Your Aarti →
                </a>
                <a
                  className="btn-outline"
                  href="https://wa.me/917518966187"
                  target="_blank"
                  rel="noopener"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <div className="chips">
                <span className="chip">
                  <b>Daily Aarti</b> at Sunset
                </span>
                <span className="chip">
                  <b>Reserved Seating</b> &amp; Boats
                </span>
                <span className="chip">
                  Assistance on <b>Call &amp; WhatsApp</b>
                </span>
              </div>
              <p className="hero-note">Dashashwamedh Ghat, Varanasi &nbsp;•&nbsp; Daily at Sunset</p>
            </div>
          </div>
        </section>

        {/* SHLOKA */}
        <section className="band" aria-label="Shloka">
          <p className="hindi">
            ॐ जय गंगे माता, जय गंगे माता।
            <br />
            जो भक्त तेरा स्मरण करे, वह सुख शांति पाता॥
          </p>
          <p className="trans">
            O Jai Gange Mata, Jai Gange Mata — Whoever remembers you with devotion, attains peace
            and happiness.
          </p>
        </section>

        {/* STORY */}
        <section className="section">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Sacred River &nbsp;•&nbsp; Living Faith</p>
              <h2>
                The Story of Maa Ganga
              </h2>
              <p>
                Maa Ganga is believed to have descended from the heavens through the matted locks
                of Lord Shiva, who released her to flow upon the earth to cleanse and liberate all
                beings. Revered as Mother, she nourishes Varanasi and all who come to her banks.
              </p>
              <p>
                Every evening at Dashashwamedh Ghat, the aarti is offered to thank Maa Ganga for
                her grace — with fire, flowers, chants and conch shells echoing along the ghats.
              </p>
              <div className="mini-list">
                <div>
                  <b>River of Salvation</b>Mokshadayini
                </div>
                <div>
                  <b>Aarti of Light</b>Gratitude to the Divine
                </div>
                <div>
                  <b>A Blessing for All</b>Peace, Purity &amp; New Beginnings
                </div>
              </div>
            </div>
            <figure className="framed">
              <img loading="lazy"
                src={`${BASE_PATH}/images/ghat-sunrise.jpg`}
                alt="Sunrise over the Ganges, Varanasi"
              />
              <figcaption>Sunrise over the Ganges, Varanasi</figcaption>
            </figure>
          </div>
        </section>

        {/* PACKAGES */}
        <section className="section maroon" id="packages">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Choose Your <em>Aarti</em>
              </h2>
              <p>
                Simple, reserved arrangements for the evening aarti — seats on the ghat or your
                own boat on the river.
              </p>
            </div>
            <div className="cards">
              <article className="card">
                <EnquireButton item="Ganga Aarti Front Seat — 2 Members" className="img-btn" label="Enquire about Ganga Aarti Front Seat — 2 Members">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/aarti-gallery-1.jpg`}
                    alt="Ganga Aarti front seat at Dashashwamedh Ghat"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Most Booked</span>
                  <h3>
                    Ganga Aarti Front Seat <span className="sub">2 Members</span>
                  </h3>
                  <ul className="tick">
                    <li>Front seat in Ganga Puja</li>
                    <li>Abhishek</li>
                    <li>Special prasad (Ganga Jal)</li>
                    <li>Close view of the aarti</li>
                    <li>Evening, daily at sunset</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Ganga Aarti Front Seat — 2 Members" />
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Ganga Aarti Front Seat — 5 Members" className="img-btn" label="Enquire about Ganga Aarti Front Seat — 5 Members">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/aarti-gallery-2.jpg`}
                    alt="Priests performing the Ganga Aarti with tiered lamps"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">For Families</span>
                  <h3>
                    Ganga Aarti Front Seat <span className="sub">5 Members</span>
                  </h3>
                  <ul className="tick">
                    <li>Front seat in Ganga Puja</li>
                    <li>Abhishek</li>
                    <li>Special prasad (Ganga Jal)</li>
                    <li>Ideal for family / group</li>
                    <li>Evening, daily at sunset</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Ganga Aarti Front Seat — 5 Members" />
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Private Boat Booking — Ganga Aarti, 3–4 Members" className="img-btn" label="Enquire about Private Boat Booking — Ganga Aarti, 3–4 Members">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/boat-ride.jpg`}
                    alt="Private boat on the Ganges during the evening aarti"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Private Experience</span>
                  <h3>
                    Private Boat Booking{' '}
                    <span className="sub">Ganga Aarti • 3–4 Members</span>
                  </h3>
                  <ul className="tick">
                    <li>Private boat on the river</li>
                    <li>Assi to Dashashwamedh route</li>
                    <li>Best aarti view from water</li>
                    <li>Evening, daily at sunset</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Private Boat Booking — Ganga Aarti, 3–4 Members" />
                  </div>
                </div>
              </article>
            </div>
            <p className="section-note">
              Also arranged: <b>Kashi Vishwanath Mandir Darshan &amp; Ayodhya Darshan</b> —
              enquire for details.
            </p>
          </div>
        </section>

        {/* BOAT BAND */}
        <section className="boat-band">
          <img loading="lazy"
            src={`${BASE_PATH}/images/evening-ghat.jpg`}
            alt="Boats on the Ganges at dusk, Varanasi"
          />
          <div className="wrap">
            <div>
              <p className="hero-eyebrow">On the River</p>
              <h2>
                Watch the Aarti
                <br />
                from <em>Your Own Boat</em>
              </h2>
              <p>A quiet, close view of the flames, chants and reflections — from the water.</p>
              <div className="boat-actions">
                <EnquireButton
                  item="Private Boat Booking — Ganga Aarti, 3–4 Members"
                  className="btn"
                >
                  Enquire about a boat →
                </EnquireButton>
                <a className="phone" href="tel:+917518966187">
                  +91 75189 66187
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                <em>Gallery</em>
              </h2>
              <p>Moments from the aarti, the ghats and the river.</p>
            </div>
            <div className="gallery">
              <figure>
                <img loading="lazy"
                  src={`${BASE_PATH}/images/aarti-gallery-3.jpg`}
                  alt="The Aarti Deepam — tiered lamps at the Ganga Aarti"
                />
                <figcaption>The Aarti Deepam</figcaption>
              </figure>
              <figure>
                <img loading="lazy"
                  src={`${BASE_PATH}/images/aarti-gallery-4.jpg`}
                  alt="Diyas of devotion at the Ganga Aarti"
                />
                <figcaption>Diyas of Devotion</figcaption>
              </figure>
              <figure>
                <img loading="lazy"
                  src={`${BASE_PATH}/images/aarti-gallery-5.jpg`}
                  alt="Boats on the Ganges"
                />
                <figcaption>Boats on the Ganges</figcaption>
              </figure>
              <figure>
                <img loading="lazy"
                  src={`${BASE_PATH}/images/aarti-gallery-7.jpg`}
                  alt="Fire and chant at the Ganga Aarti"
                />
                <figcaption>Fire &amp; Chant</figcaption>
              </figure>
              <figure>
                <img loading="lazy"
                  src={`${BASE_PATH}/images/aarti-gallery-8.jpg`}
                  alt="Dashashwamedh Ghat in the evening"
                />
                <figcaption>Dashashwamedh Ghat</figcaption>
              </figure>
              <figure>
                <img loading="lazy"
                  src={`${BASE_PATH}/images/aarti-gallery-9.jpg`}
                  alt="A diya floating on the river"
                />
                <figcaption>A Diya on the River</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* BOOKING DETAILS */}
        <section className="details-strip">
          <div className="wrap">
            <div className="detail">
              <b>Open 7 days a week</b>
              <span>Aarti daily, evening at sunset</span>
            </div>
            <div className="detail">
              <b>Bookings 7:00 am to 6:00 pm</b>
              <span>Enquire on the day for same evening</span>
            </div>
            <div className="detail">
              <b>Call or WhatsApp</b>
              <span>
                <a href="tel:+917518966187">+91 75189 66187</a>
                <br />
                <a href="tel:8810701731">88107 01731</a>
                <br />
                <a href="mailto:booking.gangaaarti@gmail.com">booking.gangaaarti@gmail.com</a>
              </span>
            </div>
            <div className="detail">
              <b>Contact person</b>
              <span>
                Gaurav Pandey, Varanasi, Uttar Pradesh, India
                <br />
                Reg. No. UDYAM-UP-75-0105673
              </span>
            </div>
            <div className="detail">
              <b>No payment online — enquire only</b>
              <span>We confirm your booking on call</span>
            </div>
          </div>
        </section>

        {/* READY TO HELP */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                We Are <em>Ready To Help</em>
              </h2>
              <p>Need help? Call our hotline, or drop a message on WhatsApp.</p>
            </div>
            <div className="help-banners">
              <img
                loading="lazy"
                src={`${BASE_PATH}/images/cta-help-1.png`}
                alt="Book your Ganga Aarti Puja — be present at the ghat by 5:00 PM, call 88107 01731"
              />
              <img
                loading="lazy"
                src={`${BASE_PATH}/images/cta-help-2.png`}
                alt="Abhishek, Maha Mrityunjaya Jaap and all types of pujan in Kashi — contact us for every auspicious occasion"
              />
            </div>
            <div className="help-actions">
              <a className="btn" href="tel:+917518966187">
                Call Our Hotline +91 75189 66187
              </a>
              <a
                className="btn-outline"
                href="https://wa.me/917518966187"
                target="_blank"
                rel="noopener"
              >
                Chat on WhatsApp
              </a>
              <a className="btn-outline" href="#enquire">
                Enquire →
              </a>
            </div>
            <div className="help-icons">
              <img
                loading="lazy"
                src={`${BASE_PATH}/images/cta-help-3.png`}
                alt="Sacred kalash for puja"
              />
              <img
                loading="lazy"
                src={`${BASE_PATH}/images/cta-help-4.png`}
                alt="Trishul — trident of Lord Shiva"
              />
            </div>
          </div>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="aarti" items={AARTI_ITEMS} />
      </main>

      <Footer />
    </>
  );
}
