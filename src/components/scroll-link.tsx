"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stripBasePath } from "@/lib/base-path";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

type ScrollLinkProps = {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

function createEase(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const dx = sampleX(t) - x;
      const slope = sampleDX(t);
      if (Math.abs(dx) < 1e-5 || Math.abs(slope) < 1e-5) break;
      t = Math.min(1, Math.max(0, t - dx / slope));
    }
    return sampleY(t);
  };
}

const easeOut = createEase(0, 0, 0.58, 1);

function scrollToTarget(target: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY;

  const finish = () => {
    target.focus({ preventScroll: true });
  };

  if (reduced || Math.abs(end - start) < 1) {
    window.scrollTo(0, end);
    finish();
    return;
  }

  const duration = 500;
  const started = performance.now();

  const tick = (now: number) => {
    const progress = Math.min(1, (now - started) / duration);
    window.scrollTo(0, start + (end - start) * easeOut(progress));
    if (progress < 1) {
      requestAnimationFrame(tick);
      return;
    }
    finish();
  };

  requestAnimationFrame(tick);
}

export function ScrollLink({ href, className, style, children }: ScrollLinkProps) {
  const pathname = usePathname();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    // Compare routes without the base path or trailing slash, so the check holds
    // when the site is served under /piram-portfolio.
    const url = new URL(href, window.location.origin);
    if (stripBasePath(url.pathname) !== stripBasePath(pathname) || url.hash.length < 2) return;

    const target = document.getElementById(url.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    // Keep the current pathname so the base path is not dropped from the URL.
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${url.hash}`,
    );
    scrollToTarget(target);
  };

  return (
    <Link href={href} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}
