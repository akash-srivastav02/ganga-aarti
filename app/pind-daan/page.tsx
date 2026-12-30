import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import EnquireButton from '../../components/EnquireButton';
import EnquiryForm from '../../components/EnquiryForm';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Pitru Pooja & Pind Daan in Varanasi | Ganga Aarti',
  description:
    'Perform the sacred Pind Daan in Gaya, Varanasi and Prayagraj with an experienced Pandit Ji — Pitru Pooja, Tarpan and Shraddha Karma. Enquire on WhatsApp or call 88107 01731.',
};

const PIND_DAAN_ITEMS = ['Pitru Pooja', 'Pind Daan', 'Tarpan', 'Shraddha Karma'];

export default function PindDaanPage() {
  return (
    <>
      <Header active="pinddaan" />

      <main>
        {/* HERO */}
        <section className="hero">
          <img
            className="hero-photo"
            src={`${BASE_PATH}/images/ghat-sunrise.jpg`}
            alt="Sunrise over the Ganges, Varanasi"
          />
          <div className="hero-inner">
            <div className="wrap">
              <p className="hero-eyebrow">Gaya &nbsp;•&nbsp; Varanasi &nbsp;•&nbsp; Prayagraj</p>
              <h1>
                <span className="english">
                  Pitru Pooja &amp; <em>Pind Daan</em>
                </span>
              </h1>
              <p className="lead">
                Honour your ancestors, seek their blessings — perform the sacred Pind Daan to
                bring peace and liberation (moksha) to your ancestors.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#enquire">
                  Enquire about Pind Daan →
                </a>
                <a className="btn-outline" href="tel:8810701731">
                  Call 88107 01731
                </a>
              </div>
              <p className="hero-note">Guided by an experienced Pandit Ji</p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Services <em>Available</em>
              </h2>
              <p>
                Perform the sacred Pind Daan in Gaya, Varanasi and Prayagraj to bring peace and
                liberation (moksha) to your ancestors. Guided by an experienced Pandit Ji, the
                ritual includes Pind offerings, water prayers, mantras, and blessings — ensuring
                divine grace for your family.
              </p>
            </div>
            <div className="cards four">
              <article className="card">
                <div className="card-body">
                  <h3>Pitru Pooja</h3>
                  <p className="desc">
                    Sacred worship for the peace of departed souls and the blessings of ancestors.
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Pitru Pooja" />
                  </div>
                </div>
              </article>

              <article className="card">
                <div className="card-body">
                  <h3>Pind Daan</h3>
                  <p className="desc">
                    Pind offerings at holy places, performed with full vidhi by an experienced
                    Pandit Ji.
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Pind Daan" />
                  </div>
                </div>
              </article>

              <article className="card">
                <div className="card-body">
                  <h3>Tarpan</h3>
                  <p className="desc">
                    Water prayers offered to ancestors with mantras, for their peace and
                    liberation.
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Tarpan" />
                  </div>
                </div>
              </article>

              <article className="card">
                <div className="card-body">
                  <h3>Shraddha Karma</h3>
                  <p className="desc">
                    Fulfil your sacred duty and receive ancestral blessings for your family.
                  </p>
                  <div className="card-actions">
                    <EnquireButton item="Shraddha Karma" />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PLACES & DETAILS */}
        <section className="section maroon">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Performed at Holy Places</p>
              <h2>
                Gaya – Varanasi – <em>Prayagraj</em>
              </h2>
              <p>
                Fulfil your sacred duty and receive ancestral blessings today.
              </p>
              <div className="mini-list">
                <div>
                  <b>Peace &amp; Liberation</b>For departed souls
                </div>
                <div>
                  <b>Pitru Dosh Removed</b>Family obstacles cleared
                </div>
                <div>
                  <b>Health &amp; Harmony</b>Blessings for the family
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">Booking Details Required</p>
              <h2>
                What We <em>Need From You</em>
              </h2>
              <p style={{ color: 'var(--cream-soft)', marginBottom: '8px' }}>
                ✓ Name &amp; Gotra of the person for whom Pind Daan is to be done
              </p>
              <p style={{ color: 'var(--cream-soft)', marginBottom: '8px' }}>
                ✓ Date you wish to book the Pooja
              </p>
              <p style={{ color: 'var(--cream-soft)', marginBottom: '8px' }}>
                ✓ Your WhatsApp number &amp; Email ID
              </p>
              <p style={{ color: 'var(--cream-soft)', marginTop: '18px' }}>
                For bookings &amp; enquiries:{' '}
                <a href="tel:8810701731" style={{ color: 'var(--cream)', fontWeight: 700 }}>
                  88107 01731
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ENQUIRY */}
        <EnquiryForm kind="pinddaan" items={PIND_DAAN_ITEMS} />
      </main>

      <Footer />
    </>
  );
}
