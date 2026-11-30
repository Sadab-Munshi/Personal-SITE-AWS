"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

type Project = {
  name: string;
  description: string;
  href?: string;
  muted?: boolean;
};

function actionLabel(label: string) {
  return label.replace(/\s*[→↗]+\s*$/u, "").trim();
}

function ProjectCard({
  project,
  liveLabel,
  locale,
}: {
  project: Project;
  liveLabel: string;
  locale: "en" | "bn" | "hi";
}) {
  const buttonLabel = actionLabel(liveLabel);
  const microLabelClass =
    locale === "en"
      ? "eyebrow text-terracotta-deep"
      : "font-sans text-[11px] font-semibold leading-normal tracking-[0.03em] text-terracotta-deep";

  return (
    <article className="shell max-w-2xl">
      <div className="panel flex flex-col items-start p-7 sm:p-9 md:p-10">
        <p className={microLabelClass}>{buttonLabel}</p>
        <h2 className="mt-5 font-serif text-display-lg text-forest md:text-display-xl">
          {project.name}
        </h2>
        <p className="mt-5 max-w-prose text-body-md leading-[1.75] text-forest md:text-body-lg">
          {project.description}
        </p>

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${buttonLabel} ${project.name}`}
            className="btn-primary mt-8"
          >
            {buttonLabel}
            <span className="btn-ico" aria-hidden>
              <ArrowUpRight size={16} weight="bold" />
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function ProjectsContent() {
  const { t, resolved } = useLanguage();
  const visibleProjects = t.projects.projects.filter((project) => !project.muted);

  return (
    <div className="container-page pb-24 pt-28 md:pb-32 md:pt-36">
      <PageHeader title={t.projects.title} description={t.projects.description} />

      <div className="mt-12 md:mt-16">
        {visibleProjects.map((project, index) => (
          <Reveal key={project.name} delay={index * 80}>
            <ProjectCard
              project={project}
              liveLabel={t.projects.liveLabel}
              locale={resolved}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
