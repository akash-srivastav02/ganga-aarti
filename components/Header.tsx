'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { BASE_PATH } from '../lib/base-path';

export type NavKey = 'aarti' | 'puja' | 'temples' | 'car' | 'rooms' | 'about' | 'gallery' | 'pinddaan';

const NAV: { key: NavKey; href: string; label: string }[] = [
  { key: 'aarti', href: '/', label: 'Home' },
  { key: 'puja', href: '/puja', label: 'Pujas' },
  { key: 'temples', href: '/temples', label: 'Temples' },
  { key: 'car', href: '/book-a-car', label: 'Book a Car' },
  { key: 'rooms', href: '/rooms-suites', label: 'Rooms & Suites' },
  { key: 'about', href: '/about', label: 'About' },
  { key: 'gallery', href: '/gallery', label: 'Gallery' },
  { key: 'pinddaan', href: '/pind-daan', label: 'Pind Daan' },
];

export default function Header({ active }: { active: NavKey }) {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // About and Gallery have no enquiry form — send their Enquire buttons to the Home form.
  const enquireHref = active === 'about' || active === 'gallery' ? '/#enquire' : '#enquire';
  // keep the current page visible in the scrolling nav on phones
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>('.active');
    if (nav && current) nav.scrollLeft = current.offsetLeft - nav.offsetLeft - 16;
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" href="/">
            <img src={`${BASE_PATH}/brand/logo-dark-bg.svg`} alt="Ganga Aarti, Varanasi" />
          </Link>
          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav
            ref={navRef}
            id="main-nav"
            className={`main-nav${menuOpen ? ' open' : ''}`}
            aria-label="Main navigation"
          >
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={item.key === active ? 'active' : undefined}
                aria-current={item.key === active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn-sm" href={enquireHref}>
            Enquire now
          </a>
        </div>
      </header>
      <nav className="mobile-bar" aria-label="Quick contact">
        <a href="tel:+917518966187" aria-label="Call +91 75189 66187">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/917518966187"
          target="_blank"
          rel="noopener"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
        <a href={enquireHref} aria-label="Enquire now">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
          </svg>
          <span>Enquire</span>
        </a>
      </nav>
    </>
  );
}
