import Link from 'next/link';

export type NavKey = 'aarti' | 'puja' | 'temples' | 'car' | 'rooms';

const NAV: { key: NavKey; href: string; label: string }[] = [
  { key: 'aarti', href: '/', label: 'Ganga Aarti' },
  { key: 'puja', href: '/puja', label: 'Pujas' },
  { key: 'temples', href: '/temples', label: 'Temples' },
  { key: 'car', href: '/book-a-car', label: 'Book a Car' },
  { key: 'rooms', href: '/rooms-suites', label: 'Rooms & Suites' },
];

export default function Header({
  brandName,
  brandSub,
  active,
}: {
  brandName: string;
  brandSub: string;
  active: NavKey;
}) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            Powered by Genoviq Social Vision Trust
          </span>
          <span>
            <a href="tel:+919120595762">+91 91205 95762</a>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap">
          <Link className="brand" href="/">
            <span>
              <span className="brand-name">{brandName}</span>
              <br />
              <span className="brand-sub">{brandSub}</span>
            </span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={item.key === active ? 'active' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn-sm" href="#enquire">
            Enquire Now →
          </a>
        </div>
      </header>
    </>
  );
}
