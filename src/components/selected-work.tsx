import Link from "next/link";
import type { ReactNode } from "react";
import { projects, type Project } from "@/content/site";
import { PageWrap } from "@/components/page-wrap";
import { SectionLabel } from "@/components/section-label";
import { assetPath } from "@/lib/base-path";

function CardBody({ project }: { project: Project }) {
  return (
    <>
      <div className={`relative aspect-[553/206] w-full shrink-0 ${project.thumbnailClassName}`}>
        <img
          src={assetPath(project.image)}
          alt={project.imageAlt}
          width={2104}
          height={748}
          className="absolute inset-0 size-full max-w-none object-cover"
        />
      </div>
      <div className="flex flex-col gap-[12.387px] border-t-[1.032px] border-line bg-surface p-6 xl:p-[33.032px]">
        <p
          className={`font-epilogue text-[11.355px] leading-[normal] font-bold tracking-[2.271px] text-ink-muted uppercase ${
            project.preserveTagSpace
              ? "whitespace-pre-wrap xl:whitespace-pre"
              : "xl:whitespace-nowrap"
          }`}
        >
          {project.tag}
        </p>
        <div className="flex items-start justify-between gap-4 xl:items-center">
          <h3 className="font-literata text-[22.71px] leading-[normal] font-bold text-ink">
            {project.title}
          </h3>
          <img
            src={assetPath(project.chevron)}
            alt=""
            width={21}
            height={21}
            className={`mt-1 size-[20.645px] max-w-none shrink-0 xl:mt-0 ${
              project.href
                ? "transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                : ""
            }`}
          />
        </div>
        <p className="font-epilogue text-[14.452px] leading-[22.71px] text-ink-muted">
          {project.body}
        </p>
      </div>
    </>
  );
}

function CardShell({ project, children }: { project: Project; children: ReactNode }) {
  const frame =
    "w-full xl:w-[553px] xl:max-w-[582.1935424804688px] xl:min-w-[516.1290283203125px] xl:shrink-0";
  const surface =
    "flex h-auto flex-col overflow-hidden rounded-project bg-surface shadow-[inset_0_0_0_1.032px_#0b10091a] xl:h-[412px]";

  if (project.href) {
    return (
      <li className={`card-shell ${frame}`}>
        <Link href={project.href} className={`card-link group ${surface}`}>
          {children}
        </Link>
      </li>
    );
  }

  return (
    <li className={frame}>
      <div className={surface}>{children}</div>
    </li>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
      className="bg-surface outline-none"
    >
      <PageWrap className="flex flex-col gap-12 pt-16 md:pt-20 xl:pt-24">
        <SectionLabel number="02" label="SELECTED WORK" id="work-heading" />
        <ul className="flex list-none flex-col gap-8 xl:flex-row xl:flex-wrap xl:gap-[44px]">
          {projects.map((project) => (
            <CardShell key={project.title} project={project}>
              <CardBody project={project} />
            </CardShell>
          ))}
        </ul>
      </PageWrap>
    </section>
  );
}
