import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Temples of Varanasi | Temples of Varanasi',
  description:
    'Visit the sacred temples of Kashi with a local guide — Kashi Vishwanath, Annapurna, Sankat Mochan, Kaal Bhairav, Durga and Tulsi Manas Mandir, from ₹499 per visit onwards. Enquire on WhatsApp or call +91 91205 95762.',
};

const TEMPLE_ITEMS = [
  'Kashi Vishwanath Temple (₹999 per visit)',
  'Annapurna Temple (₹499 per visit)',
  'Sankat Mochan Hanuman Temple (₹499 per visit)',
  'Kaal Bhairav Temple (₹499 per visit)',
  'Durga Temple (₹499 per visit)',
  'Tulsi Manas Mandir (₹499 per visit)',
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
            src={`${BASE_PATH}/images/temples-hero.jpg`}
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
                Visit the sacred temples of Kashi with a local guide —{' '}
                <strong>from ₹499 per visit onwards</strong>.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#temples">
                  Plan a Temple Visit →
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
                  <b>Local Host</b> &amp; Guide
                </span>
                <span className="chip">
                  <b>Timings &amp; Route</b> Planned
                </span>
                <span className="chip">
                  <b>Safe &amp;</b> Devotional
                </span>
                <span className="chip">
                  From <b>₹499 / visit</b>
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
                <img loading="lazy"
                  src={`${BASE_PATH}/images/temple-vishwanath.jpg`}
                  alt="Kashi Vishwanath Temple"
                />
                <div className="card-body">
                  <span className="tag">Jyotirlinga</span>
                  <h3>Kashi Vishwanath Temple</h3>
                  <p className="desc">One of the twelve Jyotirlingas, dedicated to Lord Shiva.</p>
                  <p className="price">
                    <strong>₹999</strong> <span className="per">per visit</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Kashi Vishwanath Temple (₹999 per visit)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20to%20Kashi%20Vishwanath%20Temple%20(%E2%82%B9999%20per%20visit)."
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
                  src={`${BASE_PATH}/images/temple-annapurna.jpg`}
                  alt="Annapurna Temple"
                />
                <div className="card-body">
                  <span className="tag">Goddess of Nourishment</span>
                  <h3>Annapurna Temple</h3>
                  <p className="desc">Sacred abode of Goddess Annapurna.</p>
                  <p className="price">
                    <strong>₹499</strong> <span className="per">per visit</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Annapurna Temple (₹499 per visit)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20to%20Annapurna%20Temple%20(%E2%82%B9499%20per%20visit)."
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
                  src={`${BASE_PATH}/images/temple-sankat-mochan.jpg`}
                  alt="Sankat Mochan Hanuman Temple"
                />
                <div className="card-body">
                  <span className="tag">Hanuman Mandir</span>
                  <h3>Sankat Mochan Hanuman Temple</h3>
                  <p className="desc">Believed to remove troubles and grant strength.</p>
                  <p className="price">
                    <strong>₹499</strong> <span className="per">per visit</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Sankat Mochan Hanuman Temple (₹499 per visit)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20to%20Sankat%20Mochan%20Hanuman%20Temple%20(%E2%82%B9499%20per%20visit)."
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
                  src={`${BASE_PATH}/images/temple-kaalbhairav.jpg`}
                  alt="Kaal Bhairav Temple"
                />
                <div className="card-body">
                  <span className="tag">Guardian of Kashi</span>
                  <h3>Kaal Bhairav Temple</h3>
                  <p className="desc">The fierce guardian deity of Kashi.</p>
                  <p className="price">
                    <strong>₹499</strong> <span className="per">per visit</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Kaal Bhairav Temple (₹499 per visit)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20to%20Kaal%20Bhairav%20Temple%20(%E2%82%B9499%20per%20visit)."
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
                <img loading="lazy" src={`${BASE_PATH}/images/temple-durga.jpg`} alt="Durga Temple" />
                <div className="card-body">
                  <span className="tag">Durga Kund</span>
                  <h3>Durga Temple</h3>
                  <p className="desc">A vibrant red temple dedicated to Goddess Durga.</p>
                  <p className="price">
                    <strong>₹499</strong> <span className="per">per visit</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Durga Temple (₹499 per visit)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20to%20Durga%20Temple%20(%E2%82%B9499%20per%20visit)."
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
                  src={`${BASE_PATH}/images/temple-tulsi-manas.jpg`}
                  alt="Tulsi Manas Mandir"
                />
                <div className="card-body">
                  <span className="tag">Ramayana Heritage</span>
                  <h3>Tulsi Manas Mandir</h3>
                  <p className="desc">Where Tulsidas composed the Ramcharitmanas.</p>
                  <p className="price">
                    <strong>₹499</strong> <span className="per">per visit</span>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Tulsi Manas Mandir (₹499 per visit)" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20a%20visit%20to%20Tulsi%20Manas%20Mandir%20(%E2%82%B9499%20per%20visit)."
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

        {/* BAND */}
        <section className="band">
          <p className="line">
            Guided darshan with a local host — we arrange the temple, the timings and the route.
            <small>No confusion. No queues. Just darshan, done right.</small>
          </p>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="temples" items={TEMPLE_ITEMS} />
      </main>

      <Footer brand="Ganga Aarti — Varanasi" small="© Genoviq Social Vision Trust • ॥ हर हर महादेव ॥" />
    </>
  );
}
