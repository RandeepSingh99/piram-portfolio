import { skills } from "@/content/site";
import { PageWrap } from "@/components/page-wrap";
import { SectionLabel } from "@/components/section-label";

export function Expertise() {
  return (
    <section aria-labelledby="expertise-heading" className="bg-surface-alt">
      <PageWrap className="flex flex-col gap-12 py-16 md:py-20 xl:py-24">
        <SectionLabel number="01" label="EXPERTISE" id="expertise-heading" />
        <ul className="flex list-none flex-col gap-6 xl:flex-row">
          {skills.map((skill) => (
            <li
              key={skill.number}
              className="flex w-full flex-col gap-6 rounded-card bg-surface p-7 shadow-[0_8px_12px_#0000000a,inset_0_0_0_1px_#0b10091a] backdrop-blur-[6px] md:p-9 xl:flex-1 xl:p-10"
            >
              <div className="flex items-center justify-between">
                <p className="font-fira text-[20px] leading-[normal] font-bold text-ink">
                  {skill.number}
                </p>
                <span aria-hidden className={`size-3 rounded-[6px] ${skill.dotClassName}`} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-literata text-[24px] leading-[36px] font-bold text-ink">
                  {skill.title}
                </h3>
                <p className="font-epilogue text-[15px] leading-[24px] text-ink-muted">
                  {skill.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </PageWrap>
    </section>
  );
}
