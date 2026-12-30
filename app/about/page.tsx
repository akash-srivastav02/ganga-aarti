import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'About the Ganga Aarti | Ganga Aarti, Varanasi',
  description:
    'About the evening Ganga Aarti at Dashashwamedh Ghat, Varanasi — the shloka, the birth of Maa Ganga from the Vaman Purana, and bookings on +91 75189 66187.',
};

const TESTIMONIALS = [
  {
    quote:
      'If money help a man to do well to others, it is of some value; but if not, it is simply a mass of evil, and the sooner it is got rid of, the better.',
    name: 'Das Gupta',
    role: 'Executive',
    photo: 'testimonial-das-gupta.png',
  },
  {
    quote:
      'If money help a man to do well to others, it is of some value; but if not, it is simply a mass of evil, and the sooner it is got rid of, the better.',
    name: 'Prasenjit Chakraborty',
    role: 'Pandit',
    photo: 'testimonial-prasenjit.png',
  },
  {
    quote:
      'If money help a man to do well to others, it is of some value; but if not, it is simply a mass of evil, and the sooner it is got rid of, the better.',
    name: 'Rajat Kundu',
    role: 'Pandit',
    photo: 'testimonial-rajat-kundu.png',
  },
];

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
            <div className="gallery">
              <figure>
                <img
                  loading="lazy"
                  src={`${BASE_PATH}/images/about-1.jpg`}
                  alt="Ganga Aarti at Dashashwamedh Ghat"
                />
                <figcaption>Ganga Aarti</figcaption>
              </figure>
              <figure>
                <img
                  loading="lazy"
                  src={`${BASE_PATH}/images/about-2.jpg`}
                  alt="Ganga Aarti at Dashashwamedh Ghat"
                />
                <figcaption>Ganga Aarti</figcaption>
              </figure>
              <figure>
                <img
                  loading="lazy"
                  src={`${BASE_PATH}/images/about-3.jpg`}
                  alt="Ganga Aarti at Dashashwamedh Ghat"
                />
                <figcaption>Ganga Aarti</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* BIRTH OF MAA GANGA */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                <span className="hindi">मां गंगा का जन्म</span>
              </h2>
              <p>ओम शुद्धि दाता गंगा माता नमो नमो</p>
            </div>
            <div style={{ maxWidth: '780px', margin: '0 auto' }}>
              <p style={{ color: 'var(--cream-soft)', marginBottom: '14px' }}>
                वामन पुराण के अनुसार जब भगवान विष्णु ने वामन रूप में अपना एक पैर आकाश की ओर
                उठाया तो तब ब्रह्मा जी ने भगवान विष्णु के चरण धोकर जल को अपने कमंडल में भर लिया।
                इस जल के तेज से ब्रह्मा जी के कमंडल में गंगा का जन्म हुआ। ब्रह्मा जी ने गंगा
                हिमालय को सौंप दिया इस तरह देवी पार्वती और गंगा दोनों बहन हुई। इसी में एक कथा यह
                भी है कि वामन के पैर के चोट से आकाश में छेद हो गया और तीन धारा फूट पड़ी। एक धारा
                पृथ्वी पर, एक स्वर्ग में और एक पाताल में चली गई और गंगा त्रिपथगा कहलाईं मां गंगा
                का जन्म वैशाख शुक्ल सप्तमी तिथि के दिन माना जाता है। इस बार यह तिथि आज यानी कि
                18 मई को थी।
              </p>
              <p style={{ color: 'var(--cream-soft)', marginBottom: '14px' }}>
                पुराणों में देवी गंगा के जन्म कई कथाएं मिलती हैं। साथ ही इनमें गंगा के स्वर्ग से
                पृथ्वी पर आने का रहस्य भी बताया गया है। यही नहीं देवी गंगा के मनुष्य रूप में प्रेम
                की भी अत्यंत रोचक कथा मिलती है। जो यह दर्शाती है कि गंगा की अविरल धार न केवल
                तन-मन को पवित्र करती है बल्कि यह प्रेम का संचार भी करती है।
              </p>
              <p style={{ color: 'var(--gold)', textAlign: 'center', marginTop: '20px' }}>
                नमः पार्वते पतये हर हर महादेव ...
              </p>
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
              <a className="btn-outline" href="tel:8810701731">
                Call 88107 01731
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

        {/* TESTIMONIALS */}
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                What Our <em>Congregation Say</em>
              </h2>
            </div>
            <div className="cards">
              {TESTIMONIALS.map((t) => (
                <article className="card" key={t.name}>
                  <div className="card-body">
                    <img
                      className="avatar"
                      loading="lazy"
                      src={`${BASE_PATH}/images/${t.photo}`}
                      alt={t.name}
                    />
                    <p className="desc">“{t.quote}”</p>
                    <h3>{t.name}</h3>
                    {t.role ? <p className="meta">{t.role}</p> : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
