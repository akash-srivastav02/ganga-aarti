import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Sacred Pujas in Kashi | Puja in Kashi',
  description:
    'Book a puja in Varanasi with a trusted local priest — Rudrabhishek, Mangala Aarti, Maha Mrityunjaya Jaap and more. Enquire on WhatsApp or call +91 75189 66187.',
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
            src={`${BASE_PATH}/images/puja-hero.jpg`} width={1800} height={900}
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
                Book a puja with a trusted local priest.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#enquire">
                  Book a Puja →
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
                  <b>Trusted Local</b> Priests
                </span>
                <span className="chip">
                  <b>Complete</b> Samagri
                </span>
                <span className="chip">
                  <b>Enquire first</b> — we confirm your booking on call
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
                <EnquireButton item="Rudrabhishek" className="img-btn" label="Enquire about Rudrabhishek">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/puja-rudrabhishek.jpg`} width={1200} height={800}
                    alt="Rudrabhishek puja at Kashi Vishwanath Temple"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Rudrabhishek</h3>
                  <p className="meta">Kashi Vishwanath Temple</p>
                  <p className="meta">1.5 Hours</p>
                  <div className="card-actions">
                    <EnquireButton item="Rudrabhishek">
                      Ask about this puja →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Mangala Aarti Puja" className="img-btn" label="Enquire about Mangala Aarti Puja">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/puja-mangala-aarti.jpg`} width={1200} height={800}
                    alt="Mangala Aarti Puja at Kashi Vishwanath Temple"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Mangala Aarti Puja</h3>
                  <p className="meta">Kashi Vishwanath Temple</p>
                  <p className="meta">45 Minutes</p>
                  <div className="card-actions">
                    <EnquireButton item="Mangala Aarti Puja">
                      Ask about this puja →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Maha Mrityunjaya Jaap" className="img-btn" label="Enquire about Maha Mrityunjaya Jaap">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/puja-maha-mrityunjaya.jpg`} width={1200} height={800}
                    alt="Maha Mrityunjaya Jaap"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Maha Mrityunjaya Jaap</h3>
                  <p className="meta">At Your Stay / Kashi Vishwanath</p>
                  <p className="meta">2 Hours</p>
                  <div className="card-actions">
                    <EnquireButton item="Maha Mrityunjaya Jaap">
                      Ask about this puja →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Satyanarayan Katha" className="img-btn" label="Enquire about Satyanarayan Katha">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/puja-satyanarayan.jpg`} width={1200} height={800}
                    alt="Satyanarayan Katha"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Satyanarayan Katha</h3>
                  <p className="meta">Your Home / Ghat Venue</p>
                  <p className="meta">1.5 Hours</p>
                  <div className="card-actions">
                    <EnquireButton item="Satyanarayan Katha">
                      Ask about this puja →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Ganga Aarti Puja" className="img-btn" label="Enquire about Ganga Aarti Puja">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/puja-ganga-aarti.jpg`} width={1200} height={800}
                    alt="Ganga Aarti Puja at Dashashwamedh Ghat"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Ganga Aarti Puja</h3>
                  <p className="meta">Dashashwamedh Ghat</p>
                  <p className="meta">1 Hour</p>
                  <div className="card-actions">
                    <EnquireButton item="Ganga Aarti Puja">
                      Ask about this puja →
                    </EnquireButton>
                  </div>
                </div>
              </article>

              <article className="card">
                <EnquireButton item="Kashi Vishwanath Darshan Puja" className="img-btn" label="Enquire about Kashi Vishwanath Darshan Puja">
                  <img loading="lazy"
                    src={`${BASE_PATH}/images/puja-darshan.jpg`} width={1200} height={800}
                    alt="Kashi Vishwanath Darshan Puja"
                  />
                </EnquireButton>
                <div className="card-body">
                  <h3>Kashi Vishwanath Darshan Puja</h3>
                  <p className="meta">Kashi Vishwanath Temple</p>
                  <p className="meta">1 Hour</p>
                  <div className="card-actions">
                    <EnquireButton item="Kashi Vishwanath Darshan Puja">
                      Ask about this puja →
                    </EnquireButton>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* AT A GLANCE */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Every Puja at a <em>Glance</em>
              </h2>
              <p>Where each puja is performed, and how long it takes.</p>
            </div>
            <ul className="distinct-list">
              <li>
                <b>Rudrabhishek</b> — Kashi Vishwanath Temple{' '}
                <span className="gold">• 1.5 Hours</span>
              </li>
              <li>
                <b>Mangala Aarti Puja</b> — Kashi Vishwanath Temple{' '}
                <span className="gold">• 45 Minutes</span>
              </li>
              <li>
                <b>Maha Mrityunjaya Jaap</b> — At Your Stay / Kashi Vishwanath{' '}
                <span className="gold">• 2 Hours</span>
              </li>
              <li>
                <b>Satyanarayan Katha</b> — Your Home / Ghat Venue{' '}
                <span className="gold">• 1.5 Hours</span>
              </li>
              <li>
                <b>Ganga Aarti Puja</b> — Dashashwamedh Ghat{' '}
                <span className="gold">• 1 Hour</span>
              </li>
              <li>
                <b>Kashi Vishwanath Darshan Puja</b> — Kashi Vishwanath Temple{' '}
                <span className="gold">• 1 Hour</span>
              </li>
            </ul>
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

      <Footer />
    </>
  );
}
