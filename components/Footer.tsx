import Link from 'next/link';

export default function Footer({ brand, small }: { brand: string; small: string }) {
  return (
    <footer className="site-footer">
      <p className="foot-brand">{brand}</p>
      <p className="foot-powered">Powered by Genoviq Social Vision Trust</p>
      <p className="foot-contact">
        Mint House, Nadesar, Varanasi <span className="sep">•</span> {' '}
        <a href="tel:+919120595762">+91 91205 95762</a>
      </p>
      <nav className="foot-nav" aria-label="Footer navigation">
        <Link href="/">Ganga Aarti</Link>
        <Link href="/puja">Pujas</Link>
        <Link href="/temples">Temples</Link>
        <Link href="/book-a-car">Book a Car</Link>
        <Link href="/rooms-suites">Rooms &amp; Suites</Link>
      </nav>
      <p className="foot-small">{small}</p>
    </footer>
  );
}
