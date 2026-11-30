"use client";

import { EnvelopeSimple } from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { site } from "@/lib/site";
import ContactForm from "./ContactForm";

export default function ContactPageContent() {
  const { t } = useLanguage();

  return (
    <div className="container-page pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-16">
          <Reveal>
            <header className="flex max-w-xl flex-col items-start">
              <h1 className="headline-serif text-4xl leading-[1.1] md:text-6xl md:leading-[1.08]">
                {t.contact.title}
              </h1>
              <p className="mt-5 max-w-prose text-body-md leading-[1.7] text-forest md:text-body-lg">
                {t.contact.subtitle}
              </p>
              <a
                href={`mailto:${site.email}`}
                className="link-quiet mt-8"
                aria-label={t.contact.emailDirect}
              >
                <EnvelopeSimple size={17} weight="regular" aria-hidden />
                {t.contact.emailDirect}
              </a>
            </header>
          </Reveal>

          <Reveal delay={120}>
            <div className="shell">
              <div className="panel p-5 sm:p-7 md:p-9">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
