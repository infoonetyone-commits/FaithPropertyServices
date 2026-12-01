"use client";

import { useEffect, useState } from "react";

/**
 * Looping background video that picks its source per device.
 *
 * The full-size masters are 6–29 MB each, which is a lot to push at a phone
 * on mobile data (several pages load one or two). So:
 *   - ≥768px            -> full-size `src`
 *   - narrower screens  -> lightweight `mobileSrc` (720p, well under 3 MB)
 *   - Data Saver on, or "reduce motion" preferred -> no video is downloaded;
 *     the poster frame is shown instead.
 *
 * The source is chosen after mount (a plain <video src> in server HTML would
 * start downloading the big file before any media query could run), and the
 * poster paints immediately in the meantime.
 */
export default function ResponsiveVideo({
  src,
  mobileSrc,
  poster,
  className,
}: {
  src: string;
  mobileSrc: string;
  poster: string;
  className?: string;
}) {
  const [chosen, setChosen] = useState<string | undefined>(undefined);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || connection?.saveData) return;
    setChosen(window.matchMedia("(min-width: 768px)").matches ? src : mobileSrc);
  }, [src, mobileSrc]);

  return (
    <video
      src={chosen}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload={chosen ? "auto" : "none"}
      aria-hidden="true"
      className={className}
    />
  );
}
