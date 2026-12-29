import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Rooms & Suites in Varanasi | Rooms & Suites',
  description:
    'Comfortable stays near the ghats in Varanasi, handpicked by our local team — Standard, Deluxe, Premium rooms and Suites, from ₹2,499 per night onwards. Enquire on WhatsApp or call +91 91205 95762.',
};

const ROOM_ITEMS = [
  'Standard Room (₹2,499 per night)',
  'Deluxe Room (₹3,499 per night)',
  'Premium Room (₹4,999 per night)',
  'Suite (₹7,999 per night)',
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
            src={`${BASE_PATH}/images/rooms-hero.jpg`}
            alt="An elegant hotel room with warm lighting and a view of the Ganges"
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
                Comfortable stays near the ghats, handpicked by our local team —{' '}
                <strong>from ₹2,499 per night onwards</strong>.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#rooms">
                  Choose Your Stay ↓
                </a>
                <a
                  className="btn-outline"
                  href="https://wa.me/919120595762"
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
                  <b>24x7</b> Local Support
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
            <div className="cards four">
              <article className="card">
                <img loading="lazy"
                  src={`${BASE_PATH}/images/room-standard.jpg`}
                  alt="Standard Room — City View"
                />
                <div className="card-body">
                  <h3>
                    Standard Room <span className="sub">City View</span>
                  </h3>
                  <p className="meta">2 Guests &nbsp;•&nbsp; 260 sq.ft</p>
                  <ul className="tick">
                    <li>High-Speed Wi-Fi</li>
                    <li>Air Conditioning</li>
                    <li>Tea / Coffee Maker</li>
                  </ul>
                  <p className="price">
                    <strong>₹2,499</strong> <span className="per">per night</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Standard Room (₹2,499 per night)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20Standard%20Room%20(%E2%82%B92%2C499%20per%20night)."
                        target="_blank"
                        rel="noopener"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              <article className="card">
                <img loading="lazy"
                  src={`${BASE_PATH}/images/room-deluxe.jpg`}
                  alt="Deluxe Room — River View"
                />
                <div className="card-body">
                  <h3>
                    Deluxe Room <span className="sub">River View</span>
                  </h3>
                  <p className="meta">2 Guests &nbsp;•&nbsp; 320 sq.ft</p>
                  <ul className="tick">
                    <li>High-Speed Wi-Fi</li>
                    <li>Partial Ganga View</li>
                    <li>Complimentary Breakfast</li>
                  </ul>
                  <p className="price">
                    <strong>₹3,499</strong> <span className="per">per night</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Deluxe Room (₹3,499 per night)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20Deluxe%20Room%20(%E2%82%B93%2C499%20per%20night)."
                        target="_blank"
                        rel="noopener"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              <article className="card">
                <img loading="lazy"
                  src={`${BASE_PATH}/images/room-premium.jpg`}
                  alt="Premium Room — Ganga View, Balcony"
                />
                <div className="card-body">
                  <h3>
                    Premium Room <span className="sub">Ganga View, Balcony</span>
                  </h3>
                  <p className="meta">2 Guests &nbsp;•&nbsp; 420 sq.ft</p>
                  <ul className="tick">
                    <li>High-Speed Wi-Fi</li>
                    <li>Full Ganga View</li>
                    <li>Premium Bath Amenities</li>
                  </ul>
                  <p className="price">
                    <strong>₹4,999</strong> <span className="per">per night</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Premium Room (₹4,999 per night)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20Premium%20Room%20(%E2%82%B94%2C999%20per%20night)."
                        target="_blank"
                        rel="noopener"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              <article className="card">
                <img loading="lazy"
                  src={`${BASE_PATH}/images/room-suite.jpg`}
                  alt="Suite — Private Sitting Area"
                />
                <div className="card-body">
                  <h3>
                    Suite <span className="sub">Private Sitting Area</span>
                  </h3>
                  <p className="meta">3 Guests &nbsp;•&nbsp; 650 sq.ft</p>
                  <ul className="tick">
                    <li>High-Speed Wi-Fi</li>
                    <li>Separate Living Area</li>
                    <li>Panoramic River View</li>
                  </ul>
                  <p className="price">
                    <strong>₹7,999</strong> <span className="per">per night</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Suite (₹7,999 per night)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20the%20Suite%20(%E2%82%B97%2C999%20per%20night)."
                        target="_blank"
                        rel="noopener"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="rooms" items={ROOM_ITEMS} />
      </main>

      <Footer
        brand="Ganga Aarti — Varanasi"
        small="© Genoviq Social Vision Trust • Rooms & Suites — Varanasi • Comfort near the ghats, care from our local team."
      />
    </>
  );
}
