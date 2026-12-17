import type { Metadata } from "next";
import {
  Atkinson_Hyperlegible_Mono,
  Epilogue,
  Fira_Code,
  Hanken_Grotesk,
  Literata,
} from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

const literata = Literata({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-literata-family",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-epilogue-family",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken-family",
});

const atkinson = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-atkinson-family",
});

const fira = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fira-family",
});

export const metadata: Metadata = {
  title: {
    default: site.metaTitle,
    template: `%s | ${site.name}`,
  },
  description: site.bio,
  applicationName: "Piram Portfolio",
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    title: site.metaTitle,
    description: site.bio,
    type: "website",
    locale: "en_IN",
    siteName: "Piram Portfolio",
  },
  twitter: {
    card: "summary",
    title: site.metaTitle,
    description: site.bio,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${epilogue.variable} ${hanken.variable} ${atkinson.variable} ${fira.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-surface font-epilogue text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div className="overflow-clip">
          <SiteChrome header={<SiteHeader />} footer={<SiteFooter />}>
            {children}
          </SiteChrome>
        </div>
      </body>
    </html>
  );
}
