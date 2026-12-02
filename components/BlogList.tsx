"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import SwipeDots from "@/components/SwipeDots";
import { formatBlogDate, type BlogPost } from "@/lib/blog-data";

const PER_PAGE = 6;
const ease = [0.16, 1, 0.3, 1] as const;

function Card({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      draggable={false}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-navy-deep/55 md:bg-navy-deep/20 backdrop-blur-[2px] [text-shadow:0_1px_10px_rgba(5,12,30,0.95),0_0_3px_rgba(5,12,30,0.8)] transition-shadow duration-300 hover:shadow-xl hover:shadow-cyan/5"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          draggable={false}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          style={post.imagePosition ? { objectPosition: post.imagePosition } : undefined}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/50 via-navy-deep/10 to-navy-deep/25" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="font-body text-xs max-md:text-sm font-semibold uppercase tracking-[0.14em] text-cyan/80">
          {formatBlogDate(post.date)} · {post.readTime}
        </div>
        <h2 className="mt-3 font-heading text-xl font-semibold text-white">{post.title}</h2>
        <p className="mt-3 flex-1 font-body text-sm text-white/95">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-cyan">
          Read More
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

function Arrow({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "next" ? "Next page" : "Previous page"}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-navy-deep/60 text-white backdrop-blur-sm transition-all hover:border-cyan hover:bg-cyan hover:text-navy disabled:pointer-events-none disabled:opacity-30"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={dir === "prev" ? "rotate-180" : ""}>
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/**
 * Blog index. Phones keep the one-row swipe strip of every post; sm and up
 * show six posts per page, with arrows, page dots and horizontal drag to
 * move between pages.
 */
export default function BlogList({ posts }: { posts: BlogPost[] }) {
  const pages: BlogPost[][] = [];
  for (let i = 0; i < posts.length; i += PER_PAGE) pages.push(posts.slice(i, i + PER_PAGE));

  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const dragged = useRef(false);

  function go(next: number) {
    if (next < 0 || next >= pages.length || next === page) return;
    setDir(next > page ? 1 : -1);
    setPage(next);
  }

  return (
    <>
      {/* Phones: one swipeable row, next post peeking in. */}
      <div className="sm:hidden">
        <div
          id="blog-track"
          className="-mx-5 snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-[9%] pb-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <RevealGroup className="flex w-max items-stretch gap-4">
            {posts.map((post) => (
              <RevealItem key={post.slug} className="snap-item flex w-[82vw] max-w-[380px] shrink-0 snap-center">
                <Card post={post} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <SwipeDots targetId="blog-track" labels={posts.map((p) => p.title)} inactiveClass="bg-white/60" />
      </div>

      {/* Tablet/desktop: six per page. */}
      <div className="hidden sm:block">
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={page}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: d * 80, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d * -80, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease }}
              drag={pages.length > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragStart={() => {
                dragged.current = true;
              }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80 || info.velocity.x < -500) go(page + 1);
                else if (info.offset.x > 80 || info.velocity.x > 500) go(page - 1);
                setTimeout(() => {
                  dragged.current = false;
                }, 0);
              }}
              onClickCapture={(e) => {
                if (dragged.current) e.preventDefault();
              }}
              className="grid cursor-grab grid-cols-2 items-stretch gap-8 active:cursor-grabbing lg:grid-cols-3"
            >
              {pages[page].map((post) => (
                <div key={post.slug} className="flex">
                  <Card post={post} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {pages.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-5">
            <Arrow dir="prev" disabled={page === 0} onClick={() => go(page - 1)} />
            <div className="flex items-center gap-2" role="tablist">
              {pages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={page === i}
                  aria-label={`Page ${i + 1}`}
                  onClick={() => go(i)}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span className={`h-2 rounded-full transition-all ${page === i ? "w-6 bg-cyan" : "w-2 bg-white/60"}`} />
                </button>
              ))}
            </div>
            <Arrow dir="next" disabled={page === pages.length - 1} onClick={() => go(page + 1)} />
          </div>
        )}
      </div>
    </>
  );
}
