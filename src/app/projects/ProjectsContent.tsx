"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/context/LanguageContext";

type Project = {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  muted?: boolean;
};

function actionLabel(label: string) {
  return label.replace(/\s*[→↗]+\s*$/u, "").trim();
}

/** A quiet visual thread: it suggests the path from an idea to a useful thing
 * without pretending to be a product dashboard or inventing project metrics. */
function ProjectThread() {
  return (
    <div
      aria-hidden
      className="relative min-h-[230px] overflow-hidden bg-clay-soft/70 lg:min-h-full"
    >
      <div className="absolute -right-16 top-0 h-52 w-52 rounded-full bg-sage/[0.14] blur-3xl" />
      <div className="absolute -bottom-20 -left-14 h-48 w-48 rounded-full bg-terracotta-soft/80 blur-3xl" />
      <svg
        className="absolute inset-0 h-full w-full text-sage/55"
        viewBox="0 0 420 320"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M24 242C91 242 82 153 150 151C209 149 208 70 277 72C338 74 356 143 309 170C265 195 282 257 354 259"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="3 8"
        />
        <circle cx="24" cy="242" r="6" fill="currentColor" />
        <circle cx="150" cy="151" r="5" fill="currentColor" />
        <circle cx="277" cy="72" r="6" fill="currentColor" />
        <circle cx="354" cy="259" r="6" fill="currentColor" />
      </svg>
      <div className="absolute left-[12%] top-[23%] h-16 w-16 rounded-full border border-forest/[0.09] bg-paper/60 shadow-soft" />
      <div className="absolute bottom-[17%] right-[15%] h-24 w-24 rounded-full border border-forest/[0.09] bg-paper/50 shadow-soft" />
    </div>
  );
}

function ProjectStory({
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
    <article className="shell overflow-hidden">
      <div className="panel grid overflow-hidden lg:grid-cols-[minmax(0,1.05fr)_minmax(15rem,0.95fr)]">
        <div className="relative z-10 flex min-h-[350px] flex-col items-start p-7 sm:p-9 md:p-12">
          <p className={microLabelClass}>{buttonLabel}</p>
          <h2 className="mt-5 font-serif text-display-lg text-forest md:text-display-xl">
            {project.name}
          </h2>
          <p className="mt-5 max-w-prose text-body-md leading-[1.75] text-forest md:text-body-lg">
            {project.description}
          </p>

          <ul aria-label={project.name} className="mt-7 flex flex-wrap gap-2" role="list">
            {project.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>

          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${buttonLabel} ${project.name}`}
              className="btn-primary mt-auto"
            >
              {buttonLabel}
              <span className="btn-ico" aria-hidden>
                <ArrowUpRight size={16} weight="bold" />
              </span>
            </a>
          )}
        </div>
        <ProjectThread />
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
            <ProjectStory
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
