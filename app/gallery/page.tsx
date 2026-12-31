import type { Metadata } from 'next';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Gallery, { type GalleryImage } from '../../components/Gallery';

export const metadata: Metadata = {
  title: 'Gallery | Ganga Aarti, Varanasi',
  description:
    'Gallery of the evening Ganga Aarti at Dashashwamedh Ghat, Varanasi. Enquire on WhatsApp or call +91 75189 66187.',
};

const IMAGES: GalleryImage[] = [
  { file: 'gallery-old-1.jpg', caption: 'Priest lighting the tiered lamps' },
  { file: 'gallery-old-2.jpg', caption: 'Priests waving the chamar before the crowd' },
  { file: 'gallery-old-3.jpg', caption: 'Priests in prayer, holding the chamar' },
  { file: 'gallery-old-4.jpg', caption: 'Priest raising the flaming lamp, bell in hand' },
  { file: 'gallery-old-5.jpg', caption: 'Priest carrying the tiered lamp stand' },
  { file: 'gallery-old-7.jpg', caption: 'Priest holding the multi-tier flame lamp' },
  { file: 'gallery-old-8.jpg', caption: 'Priest raising the lamp stand as the crowd watches' },
  { file: 'gallery-old-9.jpg', caption: 'Priest lifting the smoking lamp high' },
  { file: 'gallery-old-10.jpg', caption: 'Seven priests raising their lamps together' },
  { file: 'gallery-old-11.png', caption: 'Priest with the flaming lamp under the canopy' },
  { file: 'gallery-old-12.png', caption: 'Devotees offering flowers and water at the ghat' },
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
              <p>Moments from the aarti, the ghats and the river. Tap any photo to see it larger.</p>
            </div>
            <Gallery images={IMAGES} />
          </div>
        </section>
      </main>

      <Footer ctaHref="/#enquire" />
    </>
  );
}
