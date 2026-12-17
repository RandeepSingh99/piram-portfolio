import type { ReactNode } from "react";
import { ScrollLink } from "@/components/scroll-link";
import { assetPath } from "@/lib/base-path";

export function CaseFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-10 xl:px-20 ${className}`}>
      {children}
    </div>
  );
}

export function CaseNav({
  accent,
  accentText = "#ffffff",
}: {
  accent: string;
  accentText?: string;
}) {
  const link =
    "font-epilogue text-[12px] leading-none font-semibold tracking-[2.4px] text-ink-muted uppercase hover:text-ink";

  return (
    <header className="border-b border-line bg-surface">
      <CaseFrame className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between xl:h-20 xl:py-0">
        <ScrollLink
          href="/"
          className="inline-flex items-center gap-2 font-epilogue text-[15px] font-semibold text-ink"
        >
          <img
            src={assetPath("/homepage/imgArrowRight.svg")}
            alt=""
            width={16}
            height={16}
            className="size-4 rotate-180"
          />
          Back
        </ScrollLink>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-5 md:gap-8 xl:gap-12">
          <ScrollLink href="/#about" className={link}>
            About
          </ScrollLink>
          <ScrollLink
            href="/#work"
            className={`${link} text-ink underline decoration-2 underline-offset-8`}
          >
            Work
          </ScrollLink>
          <ScrollLink href="/#contact" className={link}>
            Contact
          </ScrollLink>
          <ScrollLink
            href="/#contact"
            className="inline-flex items-center justify-center rounded-nav px-6 py-2.5 font-hanken text-[10px] leading-[15px] tracking-[2px] uppercase md:px-8 md:py-3"
            style={{ backgroundColor: accent, color: accentText }}
          >
            LET&apos;S TALK
          </ScrollLink>
        </nav>
      </CaseFrame>
    </header>
  );
}

export function StatusPill({ label, dot }: { label: string; dot: string }) {
  return (
    <CaseFrame className="flex justify-end py-10">
      <p className="inline-flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 font-epilogue text-[11px] font-semibold tracking-[1.6px] text-ink-muted uppercase shadow-[0_8px_24px_#0000000a]">
        <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: dot }} />
        {label}
      </p>
    </CaseFrame>
  );
}

export function Shot({
  src,
  alt,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <img
      src={assetPath(src)}
      alt={alt}
      width={width}
      height={height}
      className={`h-auto w-full ${className}`}
    />
  );
}

export function Eyebrow({
  children,
  color,
  tone = "ink",
}: {
  children: ReactNode;
  color?: string;
  tone?: "ink" | "white";
}) {
  return (
    <p
      className={`inline-flex h-[30px] items-center px-4 font-hanken text-[12px] font-bold tracking-[2.4px] uppercase ${tone === "white" ? "text-white" : "text-ink"}`}
      style={{ backgroundColor: color }}
    >
      {children}
    </p>
  );
}
