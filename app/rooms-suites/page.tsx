import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Rooms & Suites in Varanasi | Rooms & Suites',
  description:
    'Comfortable stays near the ghats in Varanasi, handpicked by our local team — Standard, Deluxe, Premium rooms and Suites. Enquire on WhatsApp or call +91 75189 66187.',
};

const ROOM_ITEMS = [
  'Standard Room',
  'Deluxe Room',
  'Premium Room',
  'Suite',
];

export default function RoomsSuitesPage() {
  return (
    <>
      <Header active="rooms" />

      <main>
        {/* HERO */}
        <section className="hero">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/rooms-hero.jpg`} width={1800} height={900}
            alt="Hotel bedroom with a carved wooden headboard, draped canopy and warm lighting"
          />
          <div className="hero-inner">
            <div className="wrap">
              <p className="hero-eyebrow">Stays Near the Ghats</p>
              <h1>
                <span className="english">
                  Rooms &amp; Suites in <em>Varanasi</em>
                </span>
              </h1>
              <p className="lead">
                Comfortable stays near the ghats, handpicked by our local team.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#rooms">
                  Choose Your Stay →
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
                  <b>Sanitised &amp;</b> Safe Stays
                </span>
                <span className="chip">
                  <b>Close to Kashi</b> Vishwanath &amp; Ghats
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ROOM CARDS */}
        <section className="section" id="rooms">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Choose Your <em>Stay</em>
              </h2>
              <p>
                Handpicked rooms for every kind of yatra — comfort, calm and a view of the holy
                Ganges.
              </p>
            </div>
            <p className="section-note">
              All rooms include high-speed Wi-Fi.
            </p>
            <div className="cards four">
              <article className="card">
                <EnquireButton item="Standard Room" className="img-btn" label="Enquire about Standard Room">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/room-standard.jpg`} width={1200} height={800}
                    alt="Standard Room — City View"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Standard Room <span className="sub">City View</span>
                  </h3>
                  <p className="meta">2 Guests &nbsp;•&nbsp; 260 sq.ft</p>
                  <ul className="tick">
                    <li>Air Conditioning</li>
                    <li>Tea / Coffee Maker</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Standard Room">
                      Ask about this room →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Deluxe Room" className="img-btn" label="Enquire about Deluxe Room">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/room-deluxe.jpg`} width={1200} height={800}
                    alt="Deluxe Room — River View"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Deluxe Room <span className="sub">River View</span>
                  </h3>
                  <p className="meta">2 Guests &nbsp;•&nbsp; 320 sq.ft</p>
                  <ul className="tick">
                    <li>Partial Ganga View</li>
                    <li>Complimentary Breakfast</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Deluxe Room">
                      Ask about this room →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Premium Room" className="img-btn" label="Enquire about Premium Room">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/room-premium.jpg`} width={1200} height={800}
                    alt="Premium Room — Ganga View, Balcony"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Premium Room <span className="sub">Ganga View, Balcony</span>
                  </h3>
                  <p className="meta">2 Guests &nbsp;•&nbsp; 420 sq.ft</p>
                  <ul className="tick">
                    <li>Full Ganga View</li>
                    <li>Premium Bath Amenities</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Premium Room">
                      Ask about this room →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Suite" className="img-btn" label="Enquire about Suite">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/room-suite.jpg`} width={1200} height={800}
                    alt="Suite — Private Sitting Area"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Suite <span className="sub">Private Sitting Area</span>
                  </h3>
                  <p className="meta">3 Guests &nbsp;•&nbsp; 650 sq.ft</p>
                  <ul className="tick">
                    <li>Separate Living Area</li>
                    <li>Panoramic River View</li>
                  </ul>
                  <div className="card-actions">
                    <EnquireButton item="Suite">
                      Ask about this room →
                    </EnquireButton>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* WHAT YOUR STAY INCLUDES */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                What Your Stay <em>Includes</em>
              </h2>
              <p>
                Handpicked by our local team, near the ghats and close to Kashi Vishwanath.
                Every room includes high-speed Wi-Fi.
              </p>
            </div>
            <ul className="includes-list">
              <li>Air Conditioning</li>
              <li>Tea / Coffee Maker</li>
              <li>Partial Ganga View</li>
              <li>Complimentary Breakfast</li>
              <li>Full Ganga View</li>
              <li>Premium Bath Amenities</li>
              <li>Separate Living Area</li>
              <li>Panoramic River View</li>
            </ul>
          </div>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="rooms" items={ROOM_ITEMS} />
      </main>

      <Footer />
    </>
  );
}
