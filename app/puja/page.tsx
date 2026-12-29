import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Sacred Pujas in Kashi | Puja in Kashi',
  description:
    'Book a puja in Varanasi with a trusted local priest — Rudrabhishek, Mangala Aarti, Maha Mrityunjaya Jaap and more, from ₹1,100 onwards. Enquire on WhatsApp or call +91 91205 95762.',
};

const PUJA_ITEMS = [
  'Rudrabhishek',
  'Mangala Aarti Puja',
  'Maha Mrityunjaya Jaap',
  'Satyanarayan Katha',
  'Ganga Aarti Puja',
  'Kashi Vishwanath Darshan Puja',
];

export default function PujaPage() {
  return (
    <>
      <Header active="puja" />

      <main>
        {/* HERO */}
        <section className="hero">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/puja-hero.jpg`}
            alt="Priest performing a puja with flowers and diyas at a Varanasi temple"
          />
          <div className="hero-inner">
            <div className="wrap">
              <p className="hero-eyebrow">Varanasi &nbsp;•&nbsp; Kashi &nbsp;•&nbsp; Banaras</p>
              <h1>
                <span className="english">
                  Sacred Pujas in <em>Kashi</em>
                </span>
              </h1>
              <p className="lead">
                Book a puja with a trusted local priest — <strong>from ₹1,100 onwards</strong>.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#pujas">
                  Book a Puja →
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
                  <b>Trusted Local</b> Priests
                </span>
                <span className="chip">
                  <b>Complete</b> Samagri
                </span>
                <span className="chip">
                  <b>No payment now</b> — enquire first
                </span>
              </div>
              <p className="hero-note">Kashi Vishwanath Temple, Varanasi</p>
            </div>
          </div>
        </section>

        {/* PUJA CARDS */}
        <section className="section" id="pujas">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Choose Your <em>Puja</em>
              </h2>
              <p>
                Handpicked pujas performed by experienced local priests at revered temples and
                ghats of Kashi.
              </p>
            </div>
            <div className="cards">
              <article className="card">
                <img loading="lazy"
                  src={`${BASE_PATH}/images/puja-rudrabhishek.jpg`}
                  alt="Rudrabhishek puja at Kashi Vishwanath Temple"
                />
                <div className="card-body">
                  <h3>Rudrabhishek</h3>
                  <p className="meta">Kashi Vishwanath Temple</p>
                  <p className="meta">1.5 Hours</p>
                  <p className="price">
                    <strong>From ₹1,100</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Rudrabhishek" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Rudrabhishek."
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
                  src={`${BASE_PATH}/images/puja-mangala-aarti.jpg`}
                  alt="Mangala Aarti Puja at Kashi Vishwanath Temple"
                />
                <div className="card-body">
                  <h3>Mangala Aarti Puja</h3>
                  <p className="meta">Kashi Vishwanath Temple</p>
                  <p className="meta">45 Minutes</p>
                  <p className="price">
                    <strong>From ₹1,100</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Mangala Aarti Puja" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Mangala%20Aarti%20Puja."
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
                  src={`${BASE_PATH}/images/puja-maha-mrityunjaya.jpg`}
                  alt="Maha Mrityunjaya Jaap"
                />
                <div className="card-body">
                  <h3>Maha Mrityunjaya Jaap</h3>
                  <p className="meta">At Your Stay / Kashi Vishwanath</p>
                  <p className="meta">2 Hours</p>
                  <p className="price">
                    <strong>From ₹1,100</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Maha Mrityunjaya Jaap" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Maha%20Mrityunjaya%20Jaap."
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
                  src={`${BASE_PATH}/images/puja-satyanarayan.jpg`}
                  alt="Satyanarayan Katha"
                />
                <div className="card-body">
                  <h3>Satyanarayan Katha</h3>
                  <p className="meta">Your Home / Ghat Venue</p>
                  <p className="meta">1.5 Hours</p>
                  <p className="price">
                    <strong>From ₹1,100</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Satyanarayan Katha" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Satyanarayan%20Katha."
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
                  src={`${BASE_PATH}/images/puja-ganga-aarti.jpg`}
                  alt="Ganga Aarti Puja at Dashashwamedh Ghat"
                />
                <div className="card-body">
                  <h3>Ganga Aarti Puja</h3>
                  <p className="meta">Dashashwamedh Ghat</p>
                  <p className="meta">1 Hour</p>
                  <p className="price">
                    <strong>From ₹1,100</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Ganga Aarti Puja" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Ganga%20Aarti%20Puja."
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
                  src={`${BASE_PATH}/images/puja-darshan.jpg`}
                  alt="Kashi Vishwanath Darshan Puja"
                />
                <div className="card-body">
                  <h3>Kashi Vishwanath Darshan Puja</h3>
                  <p className="meta">Kashi Vishwanath Temple</p>
                  <p className="meta">1 Hour</p>
                  <p className="price">
                    <strong>From ₹1,100</strong>
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Kashi Vishwanath Darshan Puja" />
                    <div className="card-links">
                      <a href="tel:+919120595762">Call</a>
                      <a
                        href="https://wa.me/919120595762?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Kashi%20Vishwanath%20Darshan%20Puja."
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
            Every puja includes an experienced priest, complete samagri and on-ground support
            from our Kashi team.
          </p>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="puja" items={PUJA_ITEMS} />
      </main>

      <Footer
        brand="Ganga Aarti — Varanasi"
        small="© Genoviq Social Vision Trust • Sacred Pujas • Trusted Priests • Kashi Team Support"
      />
    </>
  );
}
