"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { stripBasePath } from "@/lib/base-path";

/**
 * Homepage header and footer stay on every route except the case studies,
 * which bring their own navigation from the Figma frames.
 */
export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const caseStudy = stripBasePath(pathname).startsWith("/work/");

  return (
    <>
      {caseStudy ? null : header}
      {children}
      {caseStudy ? null : footer}
    </>
  );
}
