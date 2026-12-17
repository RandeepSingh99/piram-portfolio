import Link from "next/link";
import { navItems, site } from "@/content/site";
import { PageWrap } from "@/components/page-wrap";
import { ScrollLink } from "@/components/scroll-link";

const talkClassName =
  "shrink-0 items-center justify-center rounded-nav bg-ink px-6 py-2.5 font-hanken text-[10px] leading-[15px] font-normal tracking-[2px] text-white uppercase shadow-[var(--shadow-nav)] hover:bg-hover-ink md:px-8 md:py-3";

export function SiteHeader() {
  return (
    <header className="bg-surface shadow-[inset_0_-1px_0_#0b10091a]">
      <PageWrap className="flex flex-col gap-3.5 py-4 md:flex-row md:items-center md:justify-between md:gap-8 md:py-5 xl:py-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="font-literata text-[20px] leading-[normal] font-semibold whitespace-nowrap text-ink hover:opacity-80"
          >
            {site.name}
          </Link>
          <ScrollLink href="/#contact" className={`${talkClassName} inline-flex md:hidden`}>
            {site.talkLabel}
          </ScrollLink>
        </div>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-5 md:gap-8 xl:gap-12">
          {navItems.map((item) => (
            <ScrollLink
              key={item.href}
              href={item.href}
              className="font-epilogue text-[12px] leading-[normal] font-semibold tracking-[2.4px] text-ink-muted uppercase hover:text-ink"
            >
              {item.label}
            </ScrollLink>
          ))}
          <ScrollLink href="/#contact" className={`${talkClassName} hidden md:inline-flex`}>
            {site.talkLabel}
          </ScrollLink>
        </nav>
      </PageWrap>
    </header>
  );
}
