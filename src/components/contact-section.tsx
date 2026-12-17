import { site } from "@/content/site";
import { PageWrap } from "@/components/page-wrap";
import { assetPath } from "@/lib/base-path";

function ContactGlow() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 size-[180px] xl:-top-[100px] xl:-right-[120px] xl:size-[280px]"
      >
        <div className="absolute inset-[-28.57%]">
          <img
            src={assetPath("/homepage/imgEllipse.svg")}
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -left-12 size-[150px] xl:-bottom-[80px] xl:-left-[80px] xl:size-[220px]"
      >
        <div className="absolute inset-[-36.36%]">
          <img
            src={assetPath("/homepage/imgEllipse1.svg")}
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>
    </>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="relative bg-surface outline-none"
    >
      <ContactGlow />
      <PageWrap className="relative z-10 flex flex-col gap-12 py-16 md:gap-14 md:py-20 xl:gap-16 xl:pt-24 xl:pb-[120px]">
        <div className="flex w-full items-center gap-4 pb-4">
          <p className="font-atkinson text-[14px] leading-[normal] font-medium whitespace-nowrap text-ink">
            03
          </p>
          <p className="font-epilogue text-[12px] leading-[normal] font-bold tracking-[4.8px] whitespace-nowrap text-ink uppercase">
            GET IN TOUCH
          </p>
          <div aria-hidden className="h-px min-w-4 flex-1 bg-line" />
        </div>
        <div className="flex w-full flex-col gap-10 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex w-full flex-col gap-6 xl:w-[500px] xl:shrink-0">
            <h2
              id="contact-heading"
              className="font-literata text-[36px] leading-[44px] font-bold tracking-[-0.72px] text-ink md:text-[44px] md:leading-[52px] md:tracking-[-0.88px] xl:text-[48px] xl:leading-[58px] xl:tracking-[-1px]"
            >
              {site.contactHeading}
            </h2>
            <p className="font-epilogue text-[16px] leading-[28px] text-ink">{site.contactBody}</p>
          </div>
          <div className="flex w-full flex-col gap-8 rounded-card bg-surface-glass p-7 shadow-[0_8px_24px_0_#0000000a,inset_0_0_0_1px_#0b10091a] backdrop-blur-[6px] md:p-10 xl:w-[520px] xl:shrink-0 xl:p-12">
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-dot-pink">
                <img
                  src={assetPath("/homepage/imgMail.svg")}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 max-w-none"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-epilogue text-[12px] leading-[normal] font-bold tracking-[1.2px] text-ink uppercase">
                  EMAIL
                </p>
                <a
                  href={site.emailHref}
                  className="font-fira text-[15px] leading-[normal] font-semibold break-all text-ink hover:underline xl:break-normal xl:whitespace-nowrap"
                >
                  {site.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-dot-green">
                <img
                  src={assetPath("/homepage/imgPhone.svg")}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 max-w-none"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-epilogue text-[12px] leading-[normal] font-bold tracking-[1.2px] text-ink uppercase">
                  PHONE
                </p>
                <a
                  href={site.phoneHref}
                  className="font-fira text-[15px] leading-[normal] font-semibold text-ink hover:underline xl:whitespace-nowrap"
                >
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-pin">
                <img
                  src={assetPath("/homepage/imgMapPin.svg")}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 max-w-none"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-epilogue text-[12px] leading-[normal] font-bold tracking-[1.2px] text-ink uppercase">
                  LOCATION
                </p>
                <p className="font-epilogue text-[15px] leading-[normal] font-semibold text-ink xl:whitespace-nowrap">
                  {site.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </PageWrap>
    </section>
  );
}
