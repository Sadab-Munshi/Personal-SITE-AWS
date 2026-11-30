"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

/**
 * About page — a quiet, readable introduction. The portrait is personal,
 * while the rest of the page stays intentionally simple and text-led.
 */
export default function AboutContent() {
  const { t } = useLanguage();

  return (
    <div className="container-page pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <header>
            <h1 className="headline-serif text-4xl leading-[1.1] md:text-6xl md:leading-[1.08]">
              {t.about.title}
            </h1>
          </header>
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <section className="grid items-start gap-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10 md:gap-12">
            <Image
              src="/assets/images/about-sadab-portrait.png"
              alt={t.home.signature}
              width={1254}
              height={1254}
              priority
              sizes="(min-width: 768px) 208px, 176px"
              className="mx-auto h-44 w-44 rounded-full border border-stone object-cover shadow-medium sm:mx-0 md:h-52 md:w-52"
            />

            <div className="max-w-prose">
              <p className="font-serif text-xl leading-[1.4] text-forest md:text-display-sm md:leading-[1.35]">
                {t.about.intro}
              </p>
              <p className="mt-6 text-body-md leading-[1.75] text-forest md:text-body-lg">
                {t.about.body}
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal className="mt-20 md:mt-24">
          <section>
            <h2 className="headline-serif text-3xl leading-[1.12] md:text-4xl">
              {t.about.nowTitle}
            </h2>
            <p className="mt-3 text-body-md leading-[1.7] text-forest md:text-body-lg">
              {t.about.nowSubtitle}
            </p>

            {/* No rankings or decorative icons — just the things occupying attention now. */}
            <ul className="mt-8 max-w-prose space-y-4 md:mt-10 md:space-y-5">
              {t.about.nowDoing.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body-md leading-[1.75] text-forest md:gap-4 md:text-body-lg">
                  <span
                    aria-hidden
                    className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal className="mt-16 md:mt-20">
          <section className="rounded-2xl bg-clay-soft p-6 sm:p-8 md:p-10">
            <h2 className="max-w-xl headline-serif text-2xl leading-[1.15] sm:text-3xl sm:leading-[1.12] md:text-4xl">
              {t.about.closingLine}
            </h2>
            <Link href="/projects" className="btn-primary mt-6">
              {t.home.ctaBuild}
              <span className="btn-ico" aria-hidden>
                <ArrowRight size={16} weight="bold" />
              </span>
            </Link>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
