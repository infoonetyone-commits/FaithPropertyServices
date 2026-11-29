export default function CTA({
  href = "/contact",
  light = false,
  overlay = false,
  compact = false,
}: {
  href?: string;
  /** false = default dark style. "cloud"/"beige" render a light variant in that background colour. */
  light?: false | "cloud" | "beige";
  /** Sits on a photo: no background of its own, white text with a soft shadow. */
  overlay?: boolean;
  /** Tighter vertical spacing — for use with `overlay`. */
  compact?: boolean;
}) {
  return (
    <section
      className={
        overlay
          ? `relative bg-navy-deep/60 text-white backdrop-blur-sm [text-shadow:0_2px_14px_rgba(5,12,30,0.85)] ${compact ? "py-8 sm:py-10" : "py-20"}`
          : light
            ? `bg-${light} py-20 text-navy`
            : "bg-navy-deep/75 py-20 text-white"
      }
    >
      <div className="container-x text-center">
        <h2 className={`mx-auto max-w-3xl font-heading font-semibold leading-tight ${compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}>
          Ready to transform your workplace or facility?
        </h2>
        <p className={`mx-auto max-w-2xl font-body ${compact ? "mt-3 text-base sm:text-lg" : "mt-5 text-lg"} ${overlay ? "text-white/95" : light ? "text-navy/70" : "text-white/80"}`}>
          At Faith Property Services, we help businesses across Victoria
          maintain spotless, safe, and professional environments from offices
          and factories to schools, hospitals, and retail spaces.
        </p>
        <div className={`flex justify-center ${compact ? "mt-5" : "mt-8"}`}>
          <a href={href} className="btn-primary">Get a Free Quote</a>
        </div>
      </div>
    </section>
  );
}
