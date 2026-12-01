import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogHero from "@/components/BlogHero";
import CTA from "@/components/CTA";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import SwipeDots from "@/components/SwipeDots";
import { blogPosts, formatBlogDate } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog - Faith Property Services",
  description:
    "Cleaning tips, industry insights, and news from Faith Property Services — Melbourne and Victoria's trusted commercial cleaning experts.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogHero />

      <div>
      <section className="relative overflow-hidden bg-navy-deep pt-20">
        <Image
          src="/blog-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none select-none object-cover"
          style={{ objectPosition: "center 30%" }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-deep to-transparent" />
        <div className="container-x relative">
          {/* Phones: a swipeable row, one post at a time with the next peeking in. sm and up: the grid. */}
          <div
            id="blog-track"
            className="-mx-5 snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-[9%] pb-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0 sm:pt-0"
          >
          <RevealGroup className="flex w-max items-stretch gap-4 sm:grid sm:w-auto sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <RevealItem key={post.slug} className="snap-item flex w-[82vw] max-w-[380px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-navy-deep/55 md:bg-navy-deep/20 backdrop-blur-[2px] [text-shadow:0_1px_10px_rgba(5,12,30,0.95),0_0_3px_rgba(5,12,30,0.8)] transition-shadow duration-300 hover:shadow-xl hover:shadow-cyan/5"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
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
              </RevealItem>
            ))}
          </RevealGroup>
          </div>
          <SwipeDots targetId="blog-track" labels={blogPosts.map((p) => p.title)} inactiveClass="bg-white/60" />
        </div>

        {/* Call to action — dark band across the bottom of the same photo. */}
        <div className="mt-20">
          <CTA overlay />
        </div>
      </section>
      </div>
    </main>
  );
}
