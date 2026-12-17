import Link from "next/link";
import { PageWrap } from "@/components/page-wrap";
import { site } from "@/content/site";
import { assetPath } from "@/lib/base-path";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="bg-surface outline-none">
      <PageWrap className="flex flex-col items-start py-16 md:py-20 xl:py-24">
        <h1 className="font-literata text-[40px] leading-[48px] font-bold tracking-[-0.8px] text-ink">
          Page not found
        </h1>
        <p className="mt-6 max-w-[40rem] font-epilogue text-[18px] leading-[32px] text-ink-muted">
          This page is not part of the portfolio.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 rounded-button bg-ink px-9 py-4 font-epilogue text-[13px] leading-[normal] font-bold tracking-[0.2px] text-white hover:bg-hover-ink"
        >
          <img
            src={assetPath("/homepage/imgArrowRight.svg")}
            alt=""
            width={16}
            height={16}
            className="size-4 max-w-none rotate-180"
          />
          {site.backLabel}
        </Link>
      </PageWrap>
    </main>
  );
}
