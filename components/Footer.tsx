import Link from 'next/link';

export default function Footer({ brand, small }: { brand: string; small: string }) {
  return (
    <footer className="site-footer">
      <p className="foot-brand">{brand}</p>
      <p className="foot-contact">
        <a href="tel:+917518966187">+91 75189 66187</a>
        <span className="sep">•</span>{' '}
        <a href="mailto:booking.gangaaarti@gmail.com">booking.gangaaarti@gmail.com</a>
      </p>
      <nav className="foot-nav" aria-label="Footer navigation">
        <Link href="/">Ganga Aarti</Link>
        <Link href="/puja">Pujas</Link>
        <Link href="/temples">Temples</Link>
        <Link href="/book-a-car">Book a Car</Link>
        <Link href="/rooms-suites">Rooms &amp; Suites</Link>
        <Link href="/about">About</Link>
        <Link href="/gallery">Gallery</Link>
      </nav>
      <p className="foot-small">{small}</p>
    </footer>
  );
}
