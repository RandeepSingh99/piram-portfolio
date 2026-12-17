import { site } from "@/content/site";
import { PageWrap } from "@/components/page-wrap";
import { ScrollLink } from "@/components/scroll-link";
import { assetPath } from "@/lib/base-path";

export function Hero() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="bg-surface outline-none"
    >
      <PageWrap className="flex flex-col items-stretch gap-10 py-16 md:py-20 xl:flex-row xl:items-center xl:gap-16 xl:py-24">
        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <div className="flex flex-col gap-4">
            <p className="inline-flex h-[30px] w-fit items-center bg-badge px-4 font-hanken text-[12px] leading-[normal] font-bold tracking-[4.8px] text-ink-muted uppercase">
              {site.role}
            </p>
            <h1
              id="about-heading"
              className="bg-gradient-to-b from-ink to-ink-soft bg-clip-text font-literata text-[40px] leading-[48px] font-bold tracking-[-0.8px] text-transparent md:text-[56px] md:leading-[66px] md:tracking-[-1.12px] xl:text-[64px] xl:leading-[76px] xl:tracking-[-1.28px]"
            >
              {site.name}
            </h1>
          </div>
          <p className="font-epilogue text-[18px] leading-[32px] text-ink-muted">{site.bio}</p>
          <ScrollLink
            href="/#work"
            className="inline-flex w-fit items-center gap-3 rounded-button bg-ink px-9 py-4 font-epilogue text-[13px] leading-[normal] font-bold tracking-[1.5px] text-white uppercase hover:bg-hover-ink"
          >
            {site.exploreLabel}
            <img
              src={assetPath("/homepage/imgArrowRight.svg")}
              alt=""
              width={16}
              height={16}
              className="size-4 max-w-none"
            />
          </ScrollLink>
        </div>
        <div className="mx-auto flex w-full max-w-[420px] shrink-0 items-center justify-center xl:mx-0 xl:h-[480px] xl:w-[420px] xl:max-w-none xl:p-4">
          <div className="relative aspect-[396/458] w-full shrink-0 border border-black xl:aspect-auto xl:box-content xl:h-[458px] xl:w-[396px]">
            <img
              src={assetPath("/homepage/imgProfilePicture.jpg")}
              alt="Portrait of Sarabjit Kaur Bedi"
              width={3024}
              height={4032}
              fetchPriority="high"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>
        </div>
      </PageWrap>
    </section>
  );
}
