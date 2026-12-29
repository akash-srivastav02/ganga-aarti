import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Book a Car in Varanasi | Book a Car',
  description:
    'Private cars with a local driver in Varanasi — airport transfers, temple visits and day tours, from ₹1,999 per day onwards. Enquire on WhatsApp or call +91 91205 95762.',
};

const CAR_ITEMS = [
  'Hatchback — Swift',
  'Sedan — Swift Dzire',
  'SUV — Innova Crysta',
  'Tempo Traveller',
  'Luxury Sedan — Mercedes-Benz / Audi A6',
];

export default function BookACarPage() {
  return (
    <>
      <Header active="car" />

      <main>
        {/* HERO */}
        <section className="hero">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/cars-hero.jpg`}
            alt="A clean car on a Varanasi road beside the ghats at golden hour"
          />
          <div className="hero-inner">
            <div className="wrap">
              <p className="hero-eyebrow">Private Cars &nbsp;•&nbsp; Local Driver &nbsp;•&nbsp; Varanasi</p>
              <h1>
                <span className="english">
                  Book a Car in <em>Varanasi</em>
                </span>
              </h1>
              <p className="lead">
                Private cars with a local driver, for airport transfers and temple visits —{' '}
                <strong>from ₹1,999 per day onwards</strong>.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#cars">
                  Choose Your Car ↓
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
                  <b>Verified</b> Local Drivers
                </span>
                <span className="chip">
                  <b>On-Time</b> Pickup
                </span>
                <span className="chip">
                  <b>Clean &amp;</b> Sanitized Cars
                </span>
                <span className="chip">
                  <b>Transparent</b> Pricing
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CAR CARDS */}
        <section className="section" id="cars">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Choose Your <em>Car</em>
              </h2>
              <p>
                Clean cars, courteous local drivers and fixed, transparent fares for every kind of
                journey.
              </p>
            </div>
            <div className="cards five">
              <article className="card">
                <img loading="lazy"
                  src={`${BASE_PATH}/images/car-hatchback-swift.jpg`}
                  alt="Hatchback — Swift"
                />
                <div className="card-body">
                  <h3>
                    Hatchback <span className="sub">Swift</span>
                  </h3>
                  <p className="desc">Ideal for couples &amp; quick city travel.</p>
                  <p className="meta">4 + 1 Seats &nbsp;•&nbsp; 1 Bag</p>
                  <p className="price">
                    <strong>From ₹1,999/day</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Hatchback — Swift" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20Hatchback%20%E2%80%94%20Swift."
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
                  src={`${BASE_PATH}/images/car-sedan-dzire.jpg`}
                  alt="Sedan — Swift Dzire"
                />
                <div className="card-body">
                  <h3>
                    Sedan <span className="sub">Swift Dzire</span>
                  </h3>
                  <p className="desc">Perfect for families &amp; airport transfers.</p>
                  <p className="meta">4 + 1 Seats &nbsp;•&nbsp; 2 Bags</p>
                  <p className="price">
                    <strong>From ₹1,999/day</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Sedan — Swift Dzire" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20Sedan%20%E2%80%94%20Swift%20Dzire."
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
                  src={`${BASE_PATH}/images/car-suv-innova.jpg`}
                  alt="SUV — Innova Crysta"
                />
                <div className="card-body">
                  <h3>
                    SUV <span className="sub">Innova Crysta</span>
                  </h3>
                  <p className="desc">Spacious comfort for group &amp; long drives.</p>
                  <p className="meta">6 + 1 Seats &nbsp;•&nbsp; 3 Bags</p>
                  <p className="price">
                    <strong>From ₹1,999/day</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="SUV — Innova Crysta" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20booking%20an%20SUV%20%E2%80%94%20Innova%20Crysta."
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
                  src={`${BASE_PATH}/images/car-tempo-traveller.jpg`}
                  alt="Tempo Traveller"
                />
                <div className="card-body">
                  <h3>Tempo Traveller</h3>
                  <p className="desc">Ideal for group tours, yatras &amp; weddings.</p>
                  <p className="meta">12 + 1 Seats &nbsp;•&nbsp; 12 Bags</p>
                  <p className="price">
                    <strong>From ₹1,999/day</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Tempo Traveller" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20Tempo%20Traveller."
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
                  src={`${BASE_PATH}/images/car-luxury-sedan.jpg`}
                  alt="Luxury Sedan — Mercedes-Benz / Audi A6"
                />
                <div className="card-body">
                  <h3>
                    Luxury Sedan <span className="sub">Mercedes-Benz / Audi A6</span>
                  </h3>
                  <p className="desc">For a premium experience.</p>
                  <p className="meta">4 + 1 Seats &nbsp;•&nbsp; 2 Bags</p>
                  <p className="price">
                    <strong>From ₹1,999/day</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Luxury Sedan — Mercedes-Benz / Audi A6" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20Luxury%20Sedan%20%E2%80%94%20Mercedes-Benz%20%2F%20Audi%20A6."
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
            <p className="section-note">
              <b>80 km/day</b> — Toll &amp; taxes extra. All cars include a local driver.
            </p>
          </div>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="car" items={CAR_ITEMS} />
      </main>

      <Footer
        brand="Ganga Aarti — Varanasi"
        small="© Genoviq Social Vision Trust • Varanasi, Uttar Pradesh"
      />
    </>
  );
}
