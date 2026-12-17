'use client';
import { useEffect, useRef, useState, type IframeHTMLAttributes } from 'react';

/**
 * Renders an iframe only once its box is within ~400px of the viewport, so the
 * third-party page behind it (for example the Facebook page plugin) is not
 * fetched on first load. Reserves the iframe's height up front so nothing
 * shifts when it appears. The surrounding heading and text stay in the HTML.
 */
export default function LazyIframe({
  height,
  ...props
}: IframeHTMLAttributes<HTMLIFrameElement> & { height: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          obs.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={holder} style={{ minHeight: height }}>
      {show && <iframe {...props} height={height} />}
    </div>
  );
}
