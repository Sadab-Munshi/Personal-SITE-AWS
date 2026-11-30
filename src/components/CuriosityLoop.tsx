type CuriosityLoopCopy = {
  label: string;
  kicker: string;
  prompt: string;
  steps: string[];
  closing: string;
};

/**
 * A quiet, text-led hero illustration. It describes a learning habit instead
 * of presenting a portrait, so the home page leads with curiosity rather than
 * a polished personal showcase.
 */
export default function CuriosityLoop({
  copy,
  locale,
}: {
  copy: CuriosityLoopCopy;
  locale: "en" | "bn" | "hi";
}) {
  const microLabelClass =
    locale === "en"
      ? "eyebrow text-terracotta-deep"
      : "font-sans text-[11px] font-semibold leading-normal tracking-[0.03em] text-terracotta-deep";

  return (
    <figure aria-label={copy.label} className="relative mx-auto w-full max-w-[370px]">
      <div className="relative min-h-[360px] overflow-hidden rounded-[28px] border border-forest/[0.10] bg-paper px-6 py-7 shadow-medium sm:min-h-[390px] sm:px-8 sm:py-9">
        {/* Faint paper layers keep the illustration tactile, not promotional. */}
        <div
          aria-hidden
          className="absolute -right-16 top-10 h-52 w-52 rounded-full bg-sage/[0.10] blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-clay/50 blur-3xl"
        />

        {/* A closed thread makes the learning cycle legible without adding copy. */}
        <svg
          aria-hidden
          viewBox="0 0 370 390"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-sage/45"
          preserveAspectRatio="none"
        >
          <defs>
            <marker
              id="learning-loop-arrow"
              viewBox="0 0 6 6"
              refX="5"
              refY="3"
              markerWidth="4"
              markerHeight="4"
              orient="auto"
            >
              <path d="M0 0L6 3L0 6V0Z" fill="currentColor" />
            </marker>
          </defs>
          <path
            d="M310 56C350 56 350 160 310 205C270 250 270 350 310 350C350 350 350 250 310 205C270 160 270 56 310 56Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2 7"
            markerEnd="url(#learning-loop-arrow)"
          />
          <circle cx="310" cy="56" r="4" fill="currentColor" />
          <circle cx="310" cy="205" r="3" fill="currentColor" />
          <circle cx="310" cy="350" r="4" fill="currentColor" />
        </svg>

        <div className="relative flex h-full min-h-[304px] flex-col">
          <figcaption className={microLabelClass}>{copy.kicker}</figcaption>
          <p className="mt-4 max-w-[16rem] font-serif text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-forest sm:text-[28px]">
            {copy.prompt}
          </p>

          <ol className="mt-7 space-y-0 border-y border-forest/[0.10]">
            {copy.steps.map((step, index) => (
              <li
                key={step}
                className="flex min-h-12 items-center gap-3 border-b border-forest/[0.10] py-3.5 last:border-0 sm:gap-4"
              >
                <span className="w-6 shrink-0 font-mono text-[10px] tracking-[0.12em] text-forest-mute">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pr-10 text-sm font-medium leading-snug text-forest-soft sm:text-[15px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-auto max-w-[14rem] pt-6 font-serif text-lg italic leading-snug text-forest-soft">
            {copy.closing}
          </p>
        </div>
      </div>
    </figure>
  );
}
