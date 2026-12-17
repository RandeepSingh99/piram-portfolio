import { CaseFrame, CaseNav, Eyebrow, Shot, StatusPill } from "@/components/case-study/chrome";

const accent = "#F05028";

const parts = [
  {
    n: "01",
    title: "User Facing Platform",
    body: "Allow customers to easily discover and access offers based on their location, card type, and payment method.",
  },
  {
    n: "02",
    title: "Backend Management System",
    body: "Streamline the administration of offers — including roles, users, categories, expiry dates, and lifecycle management.",
  },
];

const moments = [
  {
    k: "01 / FOCUS THE LIST",
    title: "Filters that narrow.",
    body: "Refine by category, offer type, payment instrument, distance, and sorting to focus on offers that fit.",
  },
  {
    k: "02 / START WITH INTENT",
    title: "Search with context.",
    body: "Recent searches and popular categories make it easy to resume a query or find a useful starting point.",
  },
  {
    k: "03 / EXPLORE VISUALLY",
    title: "Browse by category.",
    body: "Image-led category tiles create a quick route into offers across popular areas and brands.",
  },
];

const mobilePoints = [
  {
    n: "01",
    title: "Clear entry points",
    body: "In-store and online tabs, categories, and curated collections support different browsing intents.",
  },
  {
    n: "02",
    title: "Useful details up front",
    body: "Offer cards surface the brand and value, with nearby availability and terms close at hand.",
  },
  {
    n: "03",
    title: "Consistent mobile system",
    body: "The same visual language carries across home, category, brand, and offer-list views.",
  },
];

function Dot({ children }: { children: string }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className="mt-2 size-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: accent }}
      />
      <span>{children}</span>
    </li>
  );
}

export function IciciStudy() {
  return (
    <article className="bg-surface text-ink">
      <CaseNav accent={accent} />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden" aria-labelledby="icici-title">
          <p
            aria-hidden
            className="pointer-events-none absolute top-10 -left-4 font-literata text-[180px] leading-none font-bold text-ink/[0.05] select-none md:text-[240px]"
          >
            CASE
          </p>
          <CaseFrame className="relative py-16 md:py-20 xl:pt-20 xl:pb-28">
            <Eyebrow color={accent} tone="white">
              Product design — BFSI
            </Eyebrow>
            <div className="mt-8 grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_400px]">
              <div>
                <h1
                  id="icici-title"
                  className="font-literata text-[48px] leading-[1.02] font-bold tracking-[-1px] md:text-[64px]"
                >
                  ICICI Bank
                  <span className="block" style={{ color: accent }}>
                    Offers Ecosystem.
                  </span>
                </h1>
                <h2
                  className="mt-8 font-epilogue text-[13px] font-bold tracking-[1.6px] uppercase"
                  style={{ color: accent }}
                >
                  business context
                </h2>
                <p className="mt-4 max-w-[36rem] font-epilogue text-[16px] leading-[28px] text-ink-muted">
                  ICICI Bank&apos;s Offers platform enables customers to discover personalized
                  merchant deals based on their banking products and preferences. As the number of
                  offers grew, the existing experience made it increasingly difficult for customers
                  to find relevant deals. The project focused on redesigning the platform to improve
                  discoverability and usability while preserving existing business logic.
                </p>
              </div>
              <aside className="relative border border-ink/15 bg-surface p-8 md:p-10">
                <span
                  aria-hidden
                  className="absolute -top-3 -right-3 hidden size-8 xl:block"
                  style={{ backgroundColor: accent }}
                />
                <h2 className="font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  My role - UI/UX Designer
                </h2>
                <ul className="mt-4 space-y-2 font-epilogue text-[16px]">
                  <Dot>Research</Dot>
                  <Dot>Designing</Dot>
                  <Dot>Graphics</Dot>
                </ul>
                <h3 className="mt-8 font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  team collabs
                </h3>
                <ul className="mt-3 font-epilogue text-[16px] leading-6">
                  <Dot>Designers(x1), Frontend Engineers, Backend Engineers</Dot>
                </ul>
                <h3 className="mt-8 font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  duration
                </h3>
                <ul className="mt-3 font-epilogue text-[16px]">
                  <Dot>2 months</Dot>
                </ul>
              </aside>
            </div>
          </CaseFrame>
        </section>

        <section className="border-t border-line py-16 md:py-24" aria-labelledby="problem">
          <CaseFrame className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div>
              <Eyebrow color="#f8d2c8">problem statement</Eyebrow>
              <h2
                id="problem"
                className="mt-6 max-w-[16ch] font-literata text-[40px] leading-[1.1] font-bold md:text-[52px]"
              >
                Redesigning how a bank <span style={{ color: accent }}>serves offers.</span>
              </h2>
              <p className="mt-6 max-w-[40rem] font-epilogue text-[16px] leading-7 text-ink-muted">
                ICICI Bank wanted to redesign its Offers platform to improve both the user
                experience and the efficiency of offer management. The existing system needed to
                evolve into a robust solution with two key components.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {parts.map((part) => (
                  <article key={part.n}>
                    <p className="font-fira text-[14px] font-bold" style={{ color: accent }}>
                      {part.n} <span className="font-epilogue text-ink">{part.title}</span>
                    </p>
                    <p className="mt-2 font-epilogue text-[15px] leading-6 text-ink-muted">
                      {part.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="border border-ink/15 p-8">
              <p className="flex items-center justify-between font-epilogue text-[12px] font-bold tracking-[1.6px] uppercase">
                Main goal
                <span aria-hidden className="size-2" style={{ backgroundColor: accent }} />
              </p>
              <p className="mt-6 font-literata text-[26px] leading-9 font-bold">
                &quot;Create a platform that delivered relevant offers to customers while empowering
                internal teams to manage them with greater control and efficiency.&quot;
              </p>
            </aside>
          </CaseFrame>
        </section>

        <section aria-label="Project workflow">
          <div className="mx-auto w-full max-w-[1280px]">
            <Shot
              src="/images/case-studies/icici/workflow.png"
              alt="Project Workflow: BRS analysis, IA definition, wireframes, and UI systems."
              width={1280}
              height={583}
            />
          </div>
        </section>

        <section aria-label="Key points of the user facing platform">
          <div className="mx-auto w-full max-w-[1280px]">
            <Shot
              src="/images/case-studies/icici/key-points.png"
              alt="User facing platform key points: offer details, category filters, limited time offers, brands, location based offers, search engine, and share offers."
              width={1280}
              height={533}
            />
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="ui">
          <CaseFrame>
            <div className="grid items-end gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
              <h2 id="ui" className="font-literata text-[40px] font-bold md:text-[48px]">
                User Interface
              </h2>
              <p className="font-epilogue text-[16px] leading-7 text-ink-muted">
                A unified design system that adapts from the mobile discovery app to the
                enterprise-grade management portal.
              </p>
            </div>
            <div className="mt-8">
              <Shot
                src="/images/case-studies/icici/brand-guidelines.png"
                alt="Brand guidelines. Primary brand color #e3530f, secondary #af2a30 and #ffffff, tertiary #d1d0bc and #19366c. Font scale from H1 52px to H6 20px, and the Mulish type specimen."
                width={1000}
                height={460}
              />
            </div>
          </CaseFrame>
        </section>

        <section className="pb-8" aria-labelledby="desktop">
          <CaseFrame>
            <p
              className="font-epilogue text-[12px] font-bold tracking-[1.6px] uppercase"
              style={{ color: accent }}
            >
              desktop experience / user facing interface
            </p>
            <h2 id="desktop" className="mt-3 font-literata text-[36px] font-bold md:text-[44px]">
              See the whole offer landscape.
            </h2>
            <p className="mt-4 max-w-[46rem] font-epilogue text-[16px] leading-7 text-ink-muted">
              On desktop, broad sections make it easy to scan what is available and move from
              curated offers to popular and time-limited deals.
            </p>
          </CaseFrame>
          <div className="mx-auto mt-8 w-full max-w-[1280px] px-5 md:px-10 xl:px-16">
            <Shot
              src="/images/case-studies/icici/desktop-laptop.png"
              alt="MacBook showing the ICICI Bank offers homepage, with handpicked offers and category collections."
              width={1120}
              height={693}
            />
            <div className="mt-4 grid gap-4 font-epilogue text-[14px] leading-6 text-ink-muted md:grid-cols-[240px_minmax(0,1fr)]">
              <p className="text-ink">Desktop home · Offer discovery</p>
              <p>
                Category navigation, location, and distinct offer collections give customers several
                clear ways into the catalogue.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16" aria-labelledby="mobile">
          <CaseFrame>
            <p
              className="text-center font-epilogue text-[12px] font-bold tracking-[1.6px] uppercase"
              style={{ color: accent }}
            >
              mobile experience / user facing interface
            </p>
            <h2
              id="mobile"
              className="mt-3 text-center font-literata text-[36px] font-bold md:text-[44px]"
            >
              Relevant offers, wherever you browse.
            </h2>
            <p className="mx-auto mt-4 max-w-[42rem] text-center font-epilogue text-[16px] leading-7 text-ink-muted">
              The mobile homepage prioritizes quick scanning: switch between in-store and online
              offers, browse categories, and compare nearby or popular deals in compact cards.
            </p>
            <div className="mx-auto mt-8 max-w-[640px]">
              <Shot
                src="/images/case-studies/icici/mobile-offer.png"
                alt="ICICI Bank mobile offers home with an offer-details card for a Samsung deal."
                width={560}
                height={680}
              />
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {mobilePoints.map((point) => (
                <article key={point.n}>
                  <p className="font-fira text-[13px] font-bold" style={{ color: accent }}>
                    {point.n} <span className="font-epilogue text-ink">{point.title}</span>
                  </p>
                  <p className="mt-2 font-epilogue text-[15px] leading-6 text-ink-muted">
                    {point.body}
                  </p>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="py-8" aria-labelledby="discovery">
          <CaseFrame>
            <h2 id="discovery" className="font-literata text-[36px] font-bold md:text-[44px]">
              More ways to find <span style={{ color: accent }}>the right offer.</span>
            </h2>
            <p className="mt-4 max-w-[52rem] font-epilogue text-[16px] leading-7 text-ink-muted">
              A connected discovery experience helps customers move from broad browsing to a
              relevant shortlist. Filter the catalogue, search with intent, then explore categories
              and brands at a glance.
            </p>
            <p className="mt-8 font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
              Key moments in the discovery flow
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {moments.map((moment) => (
                <article key={moment.k} className="bg-[#f6f4f1] p-6">
                  <p
                    className="font-epilogue text-[12px] font-bold tracking-[0.8px]"
                    style={{ color: accent }}
                  >
                    {moment.k}
                  </p>
                  <h3 className="mt-3 font-literata text-[22px] font-bold">{moment.title}</h3>
                  <p className="mt-2 font-epilogue text-[15px] leading-6 text-ink-muted">
                    {moment.body}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-10 font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
              Three screens, one discovery experience
            </p>
          </CaseFrame>
          <div className="mx-auto mt-4 w-full max-w-[1280px] px-5 md:px-10 xl:px-16">
            <Shot
              src="/images/case-studies/icici/discovery-phones.png"
              alt="Three phones: filter and sort, search, and category browsing."
              width={1110}
              height={545}
            />
            <div className="mt-3 grid grid-cols-3 text-center font-epilogue text-[12px] font-bold tracking-[1px] text-ink-muted uppercase">
              <p>01 Filter & sort</p>
              <p>02 Search</p>
              <p>03 Category browsing</p>
            </div>
          </div>
        </section>

        <section className="bg-ink py-16 text-white md:py-24" aria-labelledby="admin">
          <CaseFrame>
            <Eyebrow color="#3a3a38" tone="white">
              admin facing interface
            </Eyebrow>
            <div className="mt-8 grid gap-10 xl:grid-cols-[minmax(0,1fr)_360px]">
              <div>
                <h2
                  id="admin"
                  className="max-w-[16ch] font-literata text-[40px] leading-tight font-bold md:text-[52px]"
                >
                  One workspace to run the offers ecosystem.
                </h2>
                <p className="mt-6 max-w-[36rem] font-epilogue text-[16px] leading-7 text-white/80">
                  The admin portal gives internal teams tools to monitor offer activity, create and
                  maintain offers, and manage the people and brands behind them. The workflows below
                  show how those responsibilities come together.
                </p>
              </div>
              <div>
                <p className="font-epilogue text-[12px] font-bold tracking-[1.4px] uppercase">
                  Internal platform
                </p>
                <p className="mt-3 font-epilogue text-[16px] leading-7 text-white/80">
                  Operational views for offer administrators, with clear access to dashboards, offer
                  records, users, and brand data.
                </p>
              </div>
            </div>
            <p
              className="mt-12 font-epilogue text-[12px] font-bold tracking-[1.2px]"
              style={{ color: "#f0a090" }}
            >
              01 / MONITOR
            </p>
            <h3 className="mt-2 font-literata text-[32px] font-bold">A summarised dashboard.</h3>
            <p className="mt-3 max-w-[52rem] font-epilogue text-[16px] leading-7 text-white/75">
              Summary metrics and category breakdowns help teams review the offer catalogue. Date
              Specific analytics provide a loser view of activity over a selected period.
            </p>
          </CaseFrame>
          <div className="mx-auto mt-8 w-full max-w-[1000px] px-5">
            <Shot
              src="/images/case-studies/icici/admin-dashboard.png"
              alt="ICICI Bank offer-management dashboard with offer totals, category mix, and expiring offers."
              width={710}
              height={732}
            />
          </div>
          <CaseFrame>
            <div className="mt-4 flex flex-col gap-3 font-epilogue text-[14px] text-white/80 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-white">Dashboard · Summary view</p>
                <p className="mt-3 text-[13px] tracking-[0.4px]">
                  01 Monitor / 02 Create & manage / 03 Team access
                </p>
              </div>
              <p>
                Offer totals, active offers, category mix, and key classifications in one overview.
              </p>
            </div>
            <p className="mt-2 text-right font-epilogue text-[14px]">Scroll horizontally →</p>
          </CaseFrame>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="emailer">
          <CaseFrame className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_520px]">
            <div>
              <Eyebrow color="#f6ddd6">emailer / deign intent</Eyebrow>
              <h2
                id="emailer"
                className="mt-6 font-literata text-[40px] leading-tight font-bold md:text-[48px]"
              >
                A weekly emailer for <span style={{ color: accent }}>offer discovery.</span>
              </h2>
              <p className="mt-4 max-w-[32rem] font-epilogue text-[16px] leading-7 text-ink-muted">
                Designed for ICICI Bank’s existing customers, the email organises new,
                brand-specific, and expiring offers so they’re easier to scan and act on.
              </p>
            </div>
            <Shot
              src="/images/case-studies/icici/emailer.png"
              alt="ICICI Bank Offer Management weekly updates emailer."
              width={620}
              height={900}
            />
          </CaseFrame>
        </section>
        <StatusPill label="Case study: ICICI Bank offers ecosystem" dot="#f6b2a4" />
      </main>
    </article>
  );
}
