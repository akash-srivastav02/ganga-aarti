'use client';

import { useEffect } from 'react';

/**
 * Corrects anchor landings (e.g. /#enquire from another page): the browser
 * can scroll to the target before webfonts and images finish laying the page
 * out, so the scroll stops above the form. Re-scroll to the hash target once
 * the page has settled — on load and on every hash change (soft navigations
 * do not remount the layout, so the load handler alone is not enough).
 */
export default function HashScroller() {
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const settle = () => {
      window.setTimeout(scrollToHash, 300);
      window.setTimeout(scrollToHash, 1200);
    };
    settle();
    const onLoad = () => window.setTimeout(scrollToHash, 100);
    window.addEventListener('load', onLoad);
    window.addEventListener('hashchange', settle);
    return () => {
      window.removeEventListener('load', onLoad);
      window.removeEventListener('hashchange', settle);
    };
  }, []);
  return null;
}
