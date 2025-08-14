import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    // prevent restoring previous scroll on hard reloads/navigation
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const params = new URLSearchParams(location.search);
    const target = params.get('scroll');
    // Only auto-scroll on normal route navigation, not on hard reloads or back/forward
    const nav = performance.getEntriesByType('navigation')[0];
    const navType = nav && nav.type ? nav.type : 'navigate';
    const isReloadOrBF = navType === 'reload' || navType === 'back_forward';
    if (target && !isReloadOrBF) {
      // wait for DOM
      setTimeout(() => {
        const el = document.querySelector(`#${target}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  }, [location.pathname, location.search]);

  return null;
}
