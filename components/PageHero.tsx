import Link from "next/link";

export default function PageHero({
  title,
  subtitle,
  image = "/hero.jpg",
  imagePosition = "center 28%",
  imageTransitionName,
  backLink,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  imagePosition?: string;
  imageTransitionName?: string;
  backLink?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="container-x relative flex items-center pb-12 pt-40 lg:pt-48">
        {/* Soft feathered scrim behind the title: no visible edge, but guarantees contrast on any photo */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 42% 45% at 22% 55%, rgba(6,12,32,0.6), rgba(6,12,32,0.28) 55%, transparent 100%)" }}
          aria-hidden="true"
        />
        <div className="relative w-full text-white [text-shadow:_0_2px_18px_rgb(0_0_0_/_75%),_0_0_4px_rgb(0_0_0_/_45%)]">
          {backLink && (
            <Link
              href={backLink.href}
              className="mb-5 inline-flex items-center gap-1.5 font-body text-sm font-medium text-white/80 transition-colors hover:text-cyan"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {backLink.label}
            </Link>
          )}
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-xl font-body text-lg text-white/90">{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
}
