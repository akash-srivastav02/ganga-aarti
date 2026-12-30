import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { BASE_PATH } from '../../lib/base-path';

export const metadata: Metadata = {
  title: 'Gallery | Ganga Aarti, Varanasi',
  description:
    'Gallery of the evening Ganga Aarti at Dashashwamedh Ghat, Varanasi. Enquire on WhatsApp or call +91 75189 66187.',
};

const IMAGES = [
  'gallery-old-1.jpg',
  'gallery-old-2.jpg',
  'gallery-old-3.jpg',
  'gallery-old-4.jpg',
  'gallery-old-5.jpg',
  'gallery-old-7.jpg',
  'gallery-old-8.jpg',
  'gallery-old-9.jpg',
  'gallery-old-10.jpg',
  'gallery-old-11.png',
  'gallery-old-12.png',
];

export default function GalleryPage() {
  return (
    <>
      <Header active="gallery" />

      <main>
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div className="ornament">✦</div>
              <h2>
                Our <em>Gallery</em>
              </h2>
              <p>Moments from the aarti, the ghats and the river.</p>
            </div>
            <div className="gallery">
              {IMAGES.map((img) => (
                <figure key={img}>
                  <img loading="lazy" src={`${BASE_PATH}/images/${img}`} alt="Ganga Aarti" />
                  <figcaption>Ganga Aarti</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer brand="Ganga Aarti — Varanasi" small="© Ganga Aarti • Gallery • Ganga Aarti, Varanasi" />
    </>
  );
}
