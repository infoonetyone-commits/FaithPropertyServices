import type { Metadata } from "next";
import Image from "next/image";
import BlogHero from "@/components/BlogHero";
import CTA from "@/components/CTA";
import BlogList from "@/components/BlogList";
import { blogPosts } from "@/lib/blog-data";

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
          <BlogList posts={blogPosts} />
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
