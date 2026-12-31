import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Book a Car in Varanasi | Book a Car',
  description:
    'Private cars with a local driver in Varanasi — airport transfers, temple visits and day tours. Enquire on WhatsApp or call +91 75189 66187.',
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
        <section className="hero hero-cars">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/cars-hero.jpg`} width={1800} height={900}
            alt="White sedan driving on the road along the Varanasi ghats"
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
                Private cars with a local driver, for airport transfers and temple visits.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#cars">
                  Choose Your Car →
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
                  <b>Verified</b> Local Drivers
                </span>
                <span className="chip">
                  <b>On-Time</b> Pickup
                </span>
                <span className="chip">
                  <b>Clean &amp;</b> Sanitized Cars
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
                Clean cars and courteous local drivers for every kind of journey.
              </p>
            </div>
            <div className="cards five">
              <article className="card">
                <EnquireButton item="Hatchback — Swift" className="img-btn" label="Enquire about Hatchback — Swift">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/car-hatchback-swift.jpg`} width={1200} height={800}
                    alt="Hatchback — Swift"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Hatchback <span className="sub">Swift</span>
                  </h3>
                  <p className="desc">Ideal for couples &amp; quick city travel.</p>
                  <p className="meta">4 + 1 Seats &nbsp;•&nbsp; 1 Bag</p>
                  <div className="card-actions">
                    <EnquireButton item="Hatchback — Swift">
                      Ask about this car →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Sedan — Swift Dzire" className="img-btn" label="Enquire about Sedan — Swift Dzire">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/car-sedan-dzire.jpg`} width={1200} height={800}
                    alt="Sedan — Swift Dzire"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Sedan <span className="sub">Swift Dzire</span>
                  </h3>
                  <p className="desc">Perfect for families &amp; airport transfers.</p>
                  <p className="meta">4 + 1 Seats &nbsp;•&nbsp; 2 Bags</p>
                  <div className="card-actions">
                    <EnquireButton item="Sedan — Swift Dzire">
                      Ask about this car →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="SUV — Innova Crysta" className="img-btn" label="Enquire about SUV — Innova Crysta">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/car-suv-innova.jpg`} width={1200} height={800}
                    alt="SUV — Innova Crysta"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    SUV <span className="sub">Innova Crysta</span>
                  </h3>
                  <p className="desc">Spacious comfort for group &amp; long drives.</p>
                  <p className="meta">6 + 1 Seats &nbsp;•&nbsp; 3 Bags</p>
                  <div className="card-actions">
                    <EnquireButton item="SUV — Innova Crysta">
                      Ask about this car →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Tempo Traveller" className="img-btn" label="Enquire about Tempo Traveller">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/car-tempo-traveller.jpg`} width={1200} height={519}
                    alt="Tempo Traveller"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Tempo Traveller</h3>
                  <p className="desc">Ideal for group tours, yatras &amp; weddings.</p>
                  <p className="meta">12 + 1 Seats &nbsp;•&nbsp; 12 Bags</p>
                  <div className="card-actions">
                    <EnquireButton item="Tempo Traveller">
                      Ask about this car →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Luxury Sedan — Mercedes-Benz / Audi A6" className="img-btn" label="Enquire about Luxury Sedan — Mercedes-Benz / Audi A6">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/car-luxury-sedan.jpg`} width={1200} height={800}
                    alt="Luxury Sedan — Mercedes-Benz / Audi A6"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>
                    Luxury Sedan <span className="sub">Mercedes-Benz / Audi A6</span>
                  </h3>
                  <p className="desc">For a premium experience.</p>
                  <p className="meta">4 + 1 Seats &nbsp;•&nbsp; 2 Bags</p>
                  <div className="card-actions">
                    <EnquireButton item="Luxury Sedan — Mercedes-Benz / Audi A6">
                      Ask about this car →
                    </EnquireButton>
                  </div>
                </div>
              </article>
            </div>
            <p className="section-note">
              <b>80 km/day</b> — All cars include a local driver.
            </p>
          </div>
        </section>

        {/* COMPARE THE CARS */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Compare the <em>Cars</em>
              </h2>
              <p>Seats, bags and best use, at a glance.</p>
            </div>
            <ul className="distinct-list">
              <li>
                <b>Hatchback — Swift</b> — 4 + 1 seats • 1 bag • Ideal for couples &amp; quick
                city travel
              </li>
              <li>
                <b>Sedan — Swift Dzire</b> — 4 + 1 seats • 2 bags • Perfect for families &amp;
                airport transfers
              </li>
              <li>
                <b>SUV — Innova Crysta</b> — 6 + 1 seats • 3 bags • Spacious comfort for group
                &amp; long drives
              </li>
              <li>
                <b>Tempo Traveller</b> — 12 + 1 seats • 12 bags • Ideal for group tours, yatras
                &amp; weddings
              </li>
              <li>
                <b>Luxury Sedan — Mercedes-Benz / Audi A6</b> — 4 + 1 seats • 2 bags • For a
                premium experience
              </li>
            </ul>
          </div>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="car" items={CAR_ITEMS} />
      </main>

      <Footer />
    </>
  );
}
