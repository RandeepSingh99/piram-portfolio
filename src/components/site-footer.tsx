import Link from "next/link";
import { site } from "@/content/site";
import { PageWrap } from "@/components/page-wrap";

export function SiteFooter() {
  return (
    <footer className="bg-surface shadow-[inset_0_1px_0_#0b10091a]">
      <PageWrap className="flex flex-col items-start gap-3 py-8 xl:flex-row xl:items-center xl:justify-between">
        <Link
          href="/"
          className="font-literata text-[16px] leading-[normal] font-bold text-ink hover:opacity-80"
        >
          {site.name}
        </Link>
        <p className="font-epilogue text-[12px] leading-[normal] text-ink-muted xl:text-right xl:whitespace-nowrap">
          {site.copyright}
        </p>
      </PageWrap>
    </footer>
  );
}
