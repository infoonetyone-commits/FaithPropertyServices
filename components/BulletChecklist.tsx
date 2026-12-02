"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import SwipeDots from "@/components/SwipeDots";

const COLLAPSED_COUNT = 6;

const ease = [0.16, 1, 0.3, 1] as const;

const ICONS: { test: RegExp; path: string }[] = [
  { test: /insur|safe|complian|certif|police|check/i, path: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
  { test: /schedul|flexib|hours|daytime|weekly|24|time|roster/i, path: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2" },
  { test: /bin|waste|rubbish|dispos|remov/i, path: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" },
  { test: /window|glass/i, path: "M3 3h18v18H3zM12 3v18M3 12h18" },
  { test: /eco|environment|sustain|green/i, path: "M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6" },
  { test: /staff|team|trained|expert|experience|years|professional/i, path: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.87M16 3.13A4 4 0 0116 11" },
  { test: /floor|mop|vacuum|carpet|wash|steam|pressure|water/i, path: "M12 2.7s6 6.2 6 10.3a6 6 0 01-12 0c0-4.1 6-10.3 6-10.3z" },
  { test: /clean|sanit|dust|disinfect|hygien|polish|detail/i, path: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" },
];

function iconFor(text: string) {
  return ICONS.find((i) => i.test.test(text))?.path ?? "M5 12l4 4L19 7";
}

function Tile({ text, index, className = "" }: { text: string; index: number; className?: string }) {
  // Cursor-following spotlight: pointer position feeds CSS vars read by the overlay gradient.
  function onMove(e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <RevealItem
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/30 to-white/10 p-px shadow-lg shadow-black/20 transition-shadow duration-500 hover:shadow-xl hover:shadow-cyan/25 ${className}`}
    >
      <div
        onMouseMove={onMove}
        className="relative flex h-full min-h-[120px] flex-col overflow-hidden rounded-[15px] bg-slate-950/35 p-5 sm:min-h-[190px] sm:p-6 font-body text-white sm:backdrop-blur-sm"
      >
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(58,166,185,0.35), transparent 70%)" }}
        />
        {/* big faint index numeral */}
        <span className="pointer-events-none absolute -right-1 -top-3 select-none font-heading text-7xl font-bold text-white/[0.07] transition-colors duration-500 group-hover:text-cyan/20">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/15 ring-1 ring-cyan/30 transition-all duration-500 group-hover:scale-110 group-hover:bg-cyan group-hover:shadow-lg group-hover:shadow-cyan/40">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-cyan transition-colors duration-500 group-hover:text-navy">
            <path d={iconFor(text)} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="relative mt-4 text-base font-medium sm:mt-5 sm:text-lg leading-snug text-white">{text}</p>
        {/* underline sweep */}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-cyan to-transparent transition-transform duration-500 group-hover:scale-x-100" />
      </div>
    </RevealItem>
  );
}

/**
 * A checklist that opens with a short preview and expands on click — long
 * lists (the NDIS page has several 8-16 item ones) otherwise read as a wall
 * of near-identical rows even as a grid. Short lists just render flat, no
 * toggle, since there's nothing to hide.
 */
export default function BulletChecklist({ items }: { items: string[] }) {
  return (
    <>
      <MobileSwipe items={items} />
      <div className="hidden sm:block">
        <DesktopList items={items} />
      </div>
    </>
  );
}

/** Phones: one row of tiles you swipe through, with the next tile peeking in. */
function MobileSwipe({ items }: { items: string[] }) {
  const id = useId().replace(/:/g, "");
  const trackId = `bullets-${id}`;
  const [current, setCurrent] = useState(0);
  const manyItems = items.length > 7;

  function onScroll(e: React.UIEvent<HTMLDivElement>) {
    const track = e.currentTarget;
    const tiles = Array.from(track.querySelectorAll<HTMLElement>(".snap-item"));
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    tiles.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setCurrent(best);
  }

  return (
    <div className="mt-6 sm:hidden">
      <div
        id={trackId}
        onScroll={onScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((b, i) => (
          <div key={b} className="snap-item w-[72%] shrink-0 snap-center">
            <Tile text={b} index={i} className="h-full" />
          </div>
        ))}
      </div>
      {manyItems ? (
        <div className="flex items-center justify-center gap-3 font-body text-sm font-semibold text-white">
          <span className="h-1 w-24 overflow-hidden rounded-full bg-white/25">
            <span
              className="block h-full rounded-full bg-cyan transition-all duration-300"
              style={{ width: `${((current + 1) / items.length) * 100}%` }}
            />
          </span>
          {current + 1} / {items.length}
        </div>
      ) : (
        <SwipeDots targetId={trackId} labels={items} inactiveClass="bg-white opacity-40" />
      )}
    </div>
  );
}

function DesktopList({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  const isLong = items.length > COLLAPSED_COUNT;
  // Even short lists read better as a grid once there are more than a
  // couple of items — a single full-width pill per line (as this used to
  // render) looks noticeably plainer than the two-column tile treatment
  // the long lists get right above/below it on the same page.
  const gridCols = items.length > 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-3";

  if (!isLong) {
    return (
      <RevealGroup className={`mt-6 grid gap-4 ${gridCols}`}>
        {items.map((b, i) => (
          <Tile key={b} text={b} index={i} />
        ))}
      </RevealGroup>
    );
  }

  const shown = items.slice(0, COLLAPSED_COUNT);
  const rest = items.slice(COLLAPSED_COUNT);

  return (
    <div className="mt-5">
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((b, i) => (
          <Tile key={b} text={b} index={i} />
        ))}
      </RevealGroup>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden"
          >
            <RevealGroup className="grid gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((b, i) => (
                <Tile key={b} text={b} index={COLLAPSED_COUNT + i} />
              ))}
            </RevealGroup>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-4 flex min-h-11 items-center gap-2 font-body text-sm font-semibold text-cyan transition-colors hover:text-white"
      >
        {open ? "Show less" : `Show ${rest.length} more`}
        <motion.svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease }}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
    </div>
  );
}
