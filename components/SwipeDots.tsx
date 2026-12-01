"use client";

import { useEffect, useState } from "react";

/**
 * Pager dots for a horizontally swipeable row (phones only — hidden from sm
 * up, where the row becomes a normal grid). Attaches to the scroll container
 * with the given id and treats every `.snap-item` inside it as one page.
 */
export default function SwipeDots({
  targetId,
  labels,
  hideClass = "sm:hidden",
  inactiveClass = "bg-cyan opacity-30",
}: {
  targetId: string;
  labels: string[];
  /** Tailwind class that hides the dots once the row turns into a grid (e.g. "md:hidden"). */
  hideClass?: string;
  /** Colour of the dots that aren't current — use a light one over dark photos. */
  inactiveClass?: string;
}) {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const track = document.getElementById(targetId);
    if (!track) return;
    const onScroll = () => {
      const items = Array.from(track.querySelectorAll<HTMLElement>(".snap-item"));
      if (!items.length) return;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      items.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setPage(best);
    };
    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [targetId]);

  const goTo = (i: number) => {
    const track = document.getElementById(targetId);
    const el = track?.querySelectorAll<HTMLElement>(".snap-item")[i];
    if (!track || !el) return;
    track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className={`mt-2 flex justify-center gap-2 ${hideClass}`} role="tablist">
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={page === i}
          aria-label={label}
          onClick={() => goTo(i)}
          className="flex h-6 w-6 items-center justify-center"
        >
          <span className={`h-2 rounded-full transition-all ${page === i ? "w-6 bg-cyan" : `w-2 ${inactiveClass}`}`} />
        </button>
      ))}
    </div>
  );
}
