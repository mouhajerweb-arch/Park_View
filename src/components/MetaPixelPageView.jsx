'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackMetaCustomEvent, trackMetaEvent } from '../lib/metaPixel';

export default function MetaPixelPageView() {
  const pathname = usePathname();
  const isInitialPage = useRef(true);

  useEffect(() => {
    // The base pixel sends the initial PageView. Only track client-side navigation here.
    if (isInitialPage.current) {
      isInitialPage.current = false;
      return;
    }

    trackMetaEvent('PageView');
  }, [pathname]);

  useEffect(() => {
    const reachedDepths = new Set();
    const thresholds = [25, 50, 75, 90];

    const handleScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;

      const depth = Math.round((window.scrollY / scrollableHeight) * 100);
      thresholds.forEach((threshold) => {
        if (depth >= threshold && !reachedDepths.has(threshold)) {
          reachedDepths.add(threshold);
          trackMetaCustomEvent('ScrollDepth', { percent: threshold, page_path: pathname });
        }
      });
    };

    const thirtySecondTimer = window.setTimeout(() => {
      trackMetaCustomEvent('EngagedVisit', { seconds: 30, page_path: pathname });
    }, 30000);
    const sixtySecondTimer = window.setTimeout(() => {
      trackMetaCustomEvent('EngagedVisit', { seconds: 60, page_path: pathname });
    }, 60000);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(thirtySecondTimer);
      window.clearTimeout(sixtySecondTimer);
    };
  }, [pathname]);

  return null;
}
