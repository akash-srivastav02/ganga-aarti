import './globals.css';
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/brand/favicon.svg`} />
        <link rel="apple-touch-icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/brand/app-icon.png`} />
        <meta name="theme-color" content="#4a0b0b" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <a
          className="float-btn float-wa"
          href="https://wa.me/917518966187"
          target="_blank"
          rel="noopener"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
            <path d="M8.5 9.5c.6 2.4 2.6 4.4 5 5l1-1.5-2-1-1 .5c-.7-.5-1.3-1.1-1.8-1.8l.5-1-1-2-1.7 1.8z" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a
          className="float-btn float-call"
          href="tel:+917518966187"
          aria-label="Call +91 75189 66187"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 3.2c.5-.5 1.3-.5 1.8 0l1.6 1.6c.5.5.5 1.3 0 1.8l-1 1c.8 1.7 2.1 3 3.8 3.8l1-1c.5-.5 1.3-.5 1.8 0l1.6 1.6c.5.5.5 1.3 0 1.8l-1.8 1.8c-.6.6-1.5.8-2.3.5-3.9-1.5-7-4.6-8.5-8.5-.3-.8-.1-1.7.5-2.3l1.5-1.1z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
