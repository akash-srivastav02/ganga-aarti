import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'About the Ganga Aarti | Ganga Aarti, Varanasi',
  description:
    'About the evening Ganga Aarti at Dashashwamedh Ghat, Varanasi — arranged by Gaurav Pandey. Bookings on +91 75189 66187.',
};

export default function AboutPage() {
  return (
    <>
      <Header active="about" />

      <main>
        {/* SHLOKA */}
        <section className="band" aria-label="Shloka">
          <p className="hindi">
            विश्वेशं माधवं ढुण्ढिं दण्डपाणिं च भैरवम् ।
            <br />
            वन्दे काशीं गुहां गङ्गां भवानीं मणिकर्णिकाम् ॥
          </p>
        </section>

        {/* ABOUT */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                About the <em>Ganga Aarti</em>
              </h2>
              <p>
                मैं भगवान विश्वेश, भगवान माधव, भगवान धूंधी और हाथ में दण्ड धारण करने वाले भगवान
                भैरव की पूजा करता हूँ। मैं काशी, गुहा, गंगा, भवानी और मणिकर्णिका को प्रणाम करता
                हूँ।
              </p>
            </div>
            <div className="split">
              <div>
                <p>
                  Ganga Aarti is arranged in Varanasi by Gaurav Pandey. We arrange reserved
                  seats for the evening Ganga Aarti at Dashashwamedh Ghat, private boats on the
                  Ganges, pujas, temple visits, cars, rooms, and Pind Daan in Gaya, Varanasi
                  and Prayagraj.
                </p>
                <p>
                  Bookings are open 7 days a week, 7:00 am to 6:00 pm. Enquiries are confirmed
                  on call or WhatsApp.
                </p>
                <p>
                  Contact: <b>+91 75189 66187</b> •{' '}
                  <a href="mailto:booking.gangaaarti@gmail.com">booking.gangaaarti@gmail.com</a>
                  <br />
                  Gaurav Pandey, Varanasi, Uttar Pradesh, India • Reg. No. UDYAM-UP-75-0105673
                </p>
              </div>
              <figure className="framed">
                <img
                  loading="lazy"
                  src={`${BASE_PATH}/images/about-1.jpg`} width={1600} height={1067}
                  alt="Priest raising the flaming lamp at the evening Ganga Aarti"
                />
                <figcaption>Evening Ganga Aarti at Dashashwamedh Ghat</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section maroon">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                <span className="hindi">सभी शुभ अवसर पर गंगा आरती कराने के लिए संपर्क करें</span>
              </h2>
              <p>Booking open 7 days, 7:00 am to 6:00 pm</p>
            </div>
            <p style={{ textAlign: 'center', color: 'var(--cream-soft)', marginBottom: '20px' }}>
              Contact person: <b style={{ color: 'var(--gold)' }}>Gaurav Pandey</b> — Varanasi,
              Uttar Pradesh, India • Reg. No. UDYAM-UP-75-0105673
            </p>
            <div
              style={{
                display: 'flex',
                gap: '14px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <a className="btn" href="tel:+917518966187">
                Call +91 75189 66187
              </a>
              <a className="btn-outline" href="tel:+918810701731">
                Call +91 88107 01731
              </a>
              <a
                className="btn-outline"
                href="https://wa.me/917518966187"
                target="_blank"
                rel="noopener"
              >
                Chat on WhatsApp
              </a>
              <a className="btn-outline" href="mailto:booking.gangaaarti@gmail.com">
                booking.gangaaarti@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer ctaHref="/#enquire" />
    </>
  );
}
