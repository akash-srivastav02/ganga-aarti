'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { BASE_PATH } from '../lib/base-path';

export type NavKey = 'aarti' | 'puja' | 'temples' | 'car' | 'rooms' | 'about' | 'gallery' | 'pinddaan';

const NAV: { key: NavKey; href: string; label: string }[] = [
  { key: 'aarti', href: '/', label: 'Ganga Aarti' },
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
          <nav ref={navRef} className="main-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={item.key === active ? 'active' : undefined}
                aria-current={item.key === active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn-sm" href="#enquire">
            Enquire now
          </a>
        </div>
      </header>
      <nav className="mobile-bar" aria-label="Quick contact">
        <a href="tel:+917518966187">Call</a>
        <a href="https://wa.me/917518966187" target="_blank" rel="noopener">
          WhatsApp
        </a>
        <a href="#enquire">Enquire</a>
      </nav>
    </>
  );
}
