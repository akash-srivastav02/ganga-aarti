import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Temples of Varanasi | Temples of Varanasi',
  description:
    'Visit the sacred temples of Kashi with a local guide — Kashi Vishwanath, Annapurna, Sankat Mochan, Kaal Bhairav, Durga and Tulsi Manas Mandir. Enquire on WhatsApp or call +91 75189 66187.',
};

const TEMPLE_ITEMS = [
  'Kashi Vishwanath Temple',
  'Annapurna Temple',
  'Sankat Mochan Hanuman Temple',
  'Kaal Bhairav Temple',
  'Durga Temple',
  'Tulsi Manas Mandir',
];

export default function TemplesPage() {
  return (
    <>
      <Header active="temples" />

      <main>
        {/* HERO */}
        <section className="hero">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/temples-hero.jpg`} width={1800} height={900}
            alt="Temple spires and ghats of Varanasi at sunrise"
          />
          <div className="hero-inner">
            <div className="wrap">
              <p className="hero-eyebrow">॥ काशी विश्वनाथो भवानी शंकरः ॥</p>
              <h1>
                <span className="english">
                  Temples of <em>Varanasi</em>
                </span>
              </h1>
              <p className="lead">
                Visit the sacred temples of Kashi with a local guide.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#enquire">
                  Plan a Temple Visit →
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
                  <b>Local Host</b> &amp; Guide
                </span>
                <span className="chip">
                  <b>Timings &amp; Route</b> Planned
                </span>
                <span className="chip">
                  <b>Safe &amp;</b> Devotional
                </span>
              </div>
              <p className="hero-note">Kashi — City of Light</p>
            </div>
          </div>
        </section>

        {/* TEMPLE CARDS */}
        <section className="section" id="temples">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Six Temples,
                <br />
                <em>One Divine Journey</em>
              </h2>
              <p>
                From the 12 Jyotirlinga to the Goddess of Nourishment — every temple tells a story
                of faith, protection and devotion.
              </p>
            </div>
            <div className="cards">
              <article className="card">
                <EnquireButton item="Kashi Vishwanath Temple" className="img-btn" label="Enquire about Kashi Vishwanath Temple">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/temple-vishwanath.jpg`} width={1200} height={800}
                    alt="Kashi Vishwanath Temple"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Jyotirlinga</span>
                  <h3>Kashi Vishwanath Temple</h3>
                  <p className="desc">One of the twelve Jyotirlingas, dedicated to Lord Shiva.</p>
                  <div className="card-actions">
                    <EnquireButton item="Kashi Vishwanath Temple">
                      Ask about this temple →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Annapurna Temple" className="img-btn" label="Enquire about Annapurna Temple">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/temple-annapurna.jpg`} width={1200} height={800}
                    alt="Annapurna Temple"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Goddess of Nourishment</span>
                  <h3>Annapurna Temple</h3>
                  <p className="desc">Sacred abode of Goddess Annapurna.</p>
                  <div className="card-actions">
                    <EnquireButton item="Annapurna Temple">
                      Ask about this temple →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Sankat Mochan Hanuman Temple" className="img-btn" label="Enquire about Sankat Mochan Hanuman Temple">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/temple-sankat-mochan.jpg`} width={1200} height={800}
                    alt="Sankat Mochan Hanuman Temple"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Hanuman Mandir</span>
                  <h3>Sankat Mochan Hanuman Temple</h3>
                  <p className="desc">Believed to remove troubles and grant strength.</p>
                  <div className="card-actions">
                    <EnquireButton item="Sankat Mochan Hanuman Temple">
                      Ask about this temple →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Kaal Bhairav Temple" className="img-btn" label="Enquire about Kaal Bhairav Temple">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/temple-kaalbhairav.jpg`} width={1200} height={800}
                    alt="Kaal Bhairav Temple"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Guardian of Kashi</span>
                  <h3>Kaal Bhairav Temple</h3>
                  <p className="desc">The fierce guardian deity of Kashi.</p>
                  <div className="card-actions">
                    <EnquireButton item="Kaal Bhairav Temple">
                      Ask about this temple →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Durga Temple" className="img-btn" label="Enquire about Durga Temple">
                  <img loading="lazy" src={`${BASE_PATH}/images/temple-durga.jpg`} width={1200} height={800} alt="Durga Temple" />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Durga Kund</span>
                  <h3>Durga Temple</h3>
                  <p className="desc">A vibrant red temple dedicated to Goddess Durga.</p>
                  <div className="card-actions">
                    <EnquireButton item="Durga Temple">
                      Ask about this temple →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Tulsi Manas Mandir" className="img-btn" label="Enquire about Tulsi Manas Mandir">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/temple-tulsi-manas.jpg`} width={1200} height={800}
                    alt="Tulsi Manas Mandir"
                  />
                </EnquireButton>
                <div className="card-body">
                  <span className="tag">Ramayana Heritage</span>
                  <h3>Tulsi Manas Mandir</h3>
                  <p className="desc">Where Tulsidas composed the Ramcharitmanas.</p>
                  <div className="card-actions">
                    <EnquireButton item="Tulsi Manas Mandir">
                      Ask about this temple →
                    </EnquireButton>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SUGGESTED ROUTE */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                A Suggested <em>Route</em>
              </h2>
              <p>Six temples, one divine journey — in this order.</p>
            </div>
            <ol className="route-list">
              <li>
                <b>Kashi Vishwanath Temple</b>
                <span className="gold">Jyotirlinga</span> — One of the twelve Jyotirlingas,
                dedicated to Lord Shiva.
              </li>
              <li>
                <b>Annapurna Temple</b>
                <span className="gold">Goddess of Nourishment</span> — Sacred abode of Goddess
                Annapurna.
              </li>
              <li>
                <b>Sankat Mochan Hanuman Temple</b>
                <span className="gold">Hanuman Mandir</span> — Believed to remove troubles and
                grant strength.
              </li>
              <li>
                <b>Kaal Bhairav Temple</b>
                <span className="gold">Guardian of Kashi</span> — The fierce guardian deity of
                Kashi.
              </li>
              <li>
                <b>Durga Temple</b>
                <span className="gold">Durga Kund</span> — A vibrant red temple dedicated to
                Goddess Durga.
              </li>
              <li>
                <b>Tulsi Manas Mandir</b>
                <span className="gold">Ramayana Heritage</span> — Where Tulsidas composed the
                Ramcharitmanas.
              </li>
            </ol>
          </div>
        </section>

        {/* BAND */}
        <section className="band">
          <p className="line">
            Guided darshan with a local host — we arrange the temple, the timings and the route.
            <small>No confusion. Just darshan, done right.</small>
          </p>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="temples" items={TEMPLE_ITEMS} />
      </main>

      <Footer />
    </>
  );
}
