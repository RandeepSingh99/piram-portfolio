import { CaseFrame, CaseNav, Eyebrow, Shot, StatusPill } from "@/components/case-study/chrome";

const gold = "#F0C030";
const ink = "#0B1009";

const problems = [
  {
    n: "01",
    title: "Too many options",
    body: "Instagram gave us endless places to discover, but more options often meant more uncertainty about what was actually worth visiting.",
  },
  {
    n: "02",
    title: "Scattered information",
    body: "Reviews, distance, timings, cost and recommendations lived across different platforms, making it difficult to evaluate a place in context.",
  },
  {
    n: "03",
    title: "Building the day",
    body: "Even after finding places we liked, we still had to figure out what to do, in what order, and how everything would fit together.",
  },
];

const oldSteps = [
  "Find a place",
  "Check reviews",
  "Compare",
  "Check distance",
  "Find another place",
  "Build itinerary",
];

const newSteps = ["Tell us what you want", "Get a complete day", "Refine it", "Go"];

const stats = [
  {
    label: "Planning frequency",
    value: "85%",
    descriptor: "plan multi-stop days out",
    detail: "29 of 34 in the last 3 months",
    color: "#9fd4e8",
  },
  {
    label: "Source verification",
    value: "88%",
    descriptor: "cross-check before visiting",
    detail: "30 of 34 verify with other sources before visiting",
    color: gold,
  },
  {
    label: "Planning time",
    value: "50%",
    descriptor: "spend 30+ min planning",
    detail: "21 of 42 spend 30-60 mins planning outings, including 11 spending more than 1 hour",
    color: "#9fd4e8",
  },
  {
    label: "AI adoption",
    value: "57%",
    descriptor: "already use AI tools",
    detail: "24 of 42 use AI for itineraries, places, or comparisons.",
    color: gold,
  },
];

const context = ["Destination", "People", "Budget", "Starting Point & Conveyance"];
const build = ["Preferences", "AI Planning"];
const yours = ["Review", "Swap", "Remove", "Save"];

const planPoints = [
  {
    n: "01",
    title: "Select & Match",
    body: "Finds the best places and experiences that fit your interests and constraints.",
  },
  {
    n: "02",
    title: "Organise the Flow",
    body: "Arranges them in a logical sequence, considering travel time and proximity.",
  },
  {
    n: "03",
    title: "Keep it Real",
    body: "Balances time, budget and breaks so the day feels enjoyable and doable.",
  },
  {
    n: "04",
    title: "Easy to Customise",
    body: "You can explore a place, swap or remove it, or simply ask Miko to make changes.",
  },
];

const future = [
  { n: "01", title: "Live availability", body: "Real-time opening hours and availability." },
  { n: "02", title: "Smart routing", body: "Routes that adapt to traffic and travel time." },
  {
    n: "03",
    title: "Easy bookings",
    body: "Book restaurants, activities and experiences directly.",
  },
  {
    n: "04",
    title: "Collaborative planning",
    body: "Plan together and align everyone's preferences.",
  },
  { n: "05", title: "Adaptive itineraries", body: "Adjust the day when plans change." },
];

function Dot({ children }: { children: string }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className="mt-2 size-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: gold }}
      />
      <span>{children}</span>
    </li>
  );
}

export function MikoStudy() {
  return (
    <article className="overflow-x-clip bg-surface text-ink">
      <CaseNav accent={gold} accentText={ink} />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden" aria-labelledby="dayout-title">
          <p
            aria-hidden
            className="pointer-events-none absolute top-8 -left-4 font-literata text-[180px] leading-none font-bold text-ink/[0.05] select-none md:text-[240px]"
          >
            CASE
          </p>
          <CaseFrame className="relative py-16 xl:pt-16 xl:pb-24">
            <Eyebrow color={gold}>Product design — ai city planner</Eyebrow>
            <h1
              id="dayout-title"
              className="mt-6 max-w-[18ch] font-literata text-[48px] leading-[1.02] font-bold tracking-[-1px] md:text-[64px]"
            >
              DayOut
              <span className="mt-1 block italic" style={{ color: gold }}>
                Planning a day out, without planning it.
              </span>
            </h1>
            <div className="mt-12 grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_400px]">
              <div className="xl:border-r xl:border-ink/30 xl:pr-10">
                <h2
                  className="font-epilogue text-[12px] font-bold tracking-[1.8px] uppercase"
                  style={{ color: gold }}
                >
                  Where it started
                </h2>
                <p className="mt-4 max-w-[28rem] font-epilogue text-[16px] leading-[28px] text-ink-muted">
                  Living in NCR without being locals, my husband and I always knew there was plenty
                  to explore, but deciding where to go was the hard part. I’d discover places on
                  Instagram while he’d cross-check reviews, distance and practicality on Google
                  Maps. Add budget and travel time, and planning became overwhelming. We had plenty
                  of options. We just couldn’t turn them into a plan. That sparked DayOut: What if
                  we could simply describe the day we wanted and let AI plan the rest?
                </p>
              </div>
              <aside className="relative border border-ink/20 bg-surface p-8">
                <span
                  aria-hidden
                  className="absolute -top-3 -right-3 hidden size-8 xl:block"
                  style={{ backgroundColor: gold }}
                />
                <h2 className="font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  My role - Product designer
                </h2>
                <ul className="mt-4 space-y-2 font-epilogue text-[16px]">
                  <Dot>Research</Dot>
                  <Dot>Information Architecture</Dot>
                  <Dot>UI/UX Designing</Dot>
                  <Dot>Prototyping</Dot>
                </ul>
                <h3 className="mt-8 font-epilogue text-[12px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  project scope
                </h3>
                <ul className="mt-3 space-y-2 font-epilogue text-[16px]">
                  <Dot>Product Concept</Dot>
                  <Dot>UX Strategy</Dot>
                  <Dot>End to end experience</Dot>
                </ul>
              </aside>
            </div>
          </CaseFrame>
        </section>

        <section className="border-t border-line py-16 md:py-20" aria-labelledby="problem">
          <CaseFrame>
            <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_340px]">
              <div>
                <Eyebrow color="#f8e7b0">problem statement</Eyebrow>
                <h2
                  id="problem"
                  className="mt-6 max-w-[16ch] font-literata text-[40px] leading-[1.1] font-bold md:text-[48px]"
                >
                  The problem wasn&apos;t finding places.{" "}
                  <span style={{ color: gold }}>It was deciding what to do with them.</span>
                </h2>
                <p className="mt-6 max-w-[42rem] font-epilogue text-[16px] leading-7 text-ink-muted">
                  Finding recommendations was never the real challenge. The challenge was bringing
                  together scattered information, validating every option, staying within budget and
                  figuring out what could realistically fit into one day. The more we searched, the
                  more decisions we had to make.
                </p>
              </div>
              <aside className="border border-ink/15 p-8">
                <p className="flex items-center justify-between font-epilogue text-[12px] font-bold tracking-[1.6px] uppercase">
                  Main goal
                  <span aria-hidden className="size-2" style={{ backgroundColor: gold }} />
                </p>
                <p className="mt-6 font-literata text-[26px] leading-9 font-bold">
                  Turn scattered places and preferences into a realistic day plan, allowing
                  flexibility.
                </p>
              </aside>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {problems.map((item) => (
                <article key={item.n}>
                  <p className="font-fira text-[13px] font-bold" style={{ color: gold }}>
                    {item.n} <span className="font-epilogue text-ink">{item.title}</span>
                  </p>
                  <p className="mt-2 font-epilogue text-[15px] leading-6 text-ink-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="bg-ink py-16 text-white md:py-20" aria-labelledby="shift">
          <CaseFrame>
            <p className="text-center font-epilogue text-[12px] font-bold tracking-[2px] text-white/70 uppercase">
              The shift
            </p>
            <h2
              id="shift"
              className="mt-3 text-center font-literata text-[36px] font-bold md:text-[48px]"
            >
              How DayOut flips the old process
            </h2>
            <p className="mx-auto mt-4 max-w-[46rem] text-center font-epilogue text-[16px] leading-7 text-white/75">
              Most travel discovery starts with searching individual places, then cobbling together
              an itinerary. DayOut flips this process.
            </p>
            <div className="mt-10 grid items-stretch gap-6 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="font-epilogue text-[12px] font-bold tracking-[1px] text-white/60 uppercase">
                  Old · Fragmented search
                </p>
                <h3 className="mt-3 font-literata text-[24px] font-bold">
                  We pieced together every stop, review, and route ourselves.
                </h3>
                <ul className="mt-4 space-y-2 font-epilogue text-[15px] text-white/80">
                  {oldSteps.map((step) => (
                    <li key={step}>· {step}</li>
                  ))}
                </ul>
                <p className="mt-6 font-epilogue text-[12px] tracking-[1px] text-white/60 uppercase">
                  6 manual steps · High friction
                </p>
              </article>
              <p
                aria-hidden
                className="self-center text-center text-[28px]"
                style={{ color: gold }}
              >
                →
              </p>
              <article className="rounded-2xl border border-white/10 bg-[#1a1c16] p-6">
                <p
                  className="font-epilogue text-[12px] font-bold tracking-[1px] uppercase"
                  style={{ color: gold }}
                >
                  New · DayOut flow
                </p>
                <h3 className="mt-3 font-literata text-[24px] font-bold">
                  DayOut gives users a complete day in four simple moves.
                </h3>
                <ul className="mt-4 space-y-2 font-epilogue text-[15px] text-white/80">
                  {newSteps.map((step) => (
                    <li key={step}>· {step}</li>
                  ))}
                </ul>
                <p
                  className="mt-6 font-epilogue text-[12px] tracking-[1px] uppercase"
                  style={{ color: gold }}
                >
                  4 guided steps · Low friction
                </p>
              </article>
            </div>
          </CaseFrame>
        </section>

        <section className="py-16 md:py-20" aria-labelledby="audience">
          <CaseFrame>
            <Eyebrow color="#f8e7b0">target audience</Eyebrow>
            <h2
              id="audience"
              className="mt-5 max-w-[20ch] font-literata text-[36px] leading-tight font-bold md:text-[48px]"
            >
              Built for people who want to go out, not plan it.
            </h2>
            <p className="mt-5 max-w-[46rem] font-epilogue text-[16px] leading-7 text-ink-muted">
              DayOut initially focuses on 20–40-year-olds living in Tier 1 cities who regularly plan
              outings with friends, partners or family and are comfortable using digital tools to
              discover and organise their day.
            </p>
            <dl className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-3">
              <div>
                <dt className="font-epilogue text-[11px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  Urban audience
                </dt>
                <dd className="mt-2 font-literata text-[22px] font-bold">Tier 1 cities</dd>
              </div>
              <div>
                <dt className="font-epilogue text-[11px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  Life stage
                </dt>
                <dd className="mt-2 font-literata text-[22px] font-bold">
                  Students · Employed · Self-employed
                </dd>
              </div>
              <div>
                <dt className="font-epilogue text-[11px] font-bold tracking-[1.4px] text-ink-muted uppercase">
                  Use case
                </dt>
                <dd className="mt-2 font-literata text-[22px] font-bold">
                  Days with stops, activities, and constraints to manage.
                </dd>
              </div>
            </dl>
            <p className="mt-8 font-epilogue text-[16px] text-ink-muted italic">
              To understand how this audience currently plans a day out, I conducted a survey with
              42 respondents.
            </p>
          </CaseFrame>
        </section>

        <section className="bg-[#f7f6f3] py-16 md:py-20" aria-labelledby="survey">
          <CaseFrame>
            <Eyebrow color="#f8e7b0">survey insight</Eyebrow>
            <h2
              id="survey"
              className="mt-5 font-literata text-[36px] leading-tight font-bold md:text-[48px]"
            >
              Too many options. Too much to coordinate.
            </h2>
            <p className="mt-4 max-w-[46rem] font-epilogue text-[16px] leading-7 text-ink-muted">
              People already have plenty of ways to discover places. The friction is checking,
              comparing and fitting those choices into one workable day.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <article key={stat.label} className="bg-surface p-6">
                  <p className="font-epilogue text-[11px] font-bold tracking-[1.2px] text-ink-muted uppercase">
                    {stat.label}
                  </p>
                  <p
                    className="mt-3 font-literata text-[56px] leading-none font-bold"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-3 font-epilogue text-[15px] font-semibold">{stat.descriptor}</p>
                  <p className="mt-2 font-epilogue text-[13px] leading-5 text-ink-muted">
                    {stat.detail}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-right font-epilogue text-[12px] text-ink-muted">
              Source: Primary research survey · n=42
            </p>
            <div className="mt-12 border-l-4 pl-6" style={{ borderColor: "#7eb7e0" }}>
              <p className="font-epilogue text-[12px] font-bold tracking-[1.6px] text-ink-muted uppercase">
                The opportunity
              </p>
              <h3 className="mt-3 max-w-[20ch] font-literata text-[32px] leading-tight font-bold md:text-[40px]">
                What if planning started with the day, not the destination?
              </h3>
              <p className="mt-4 max-w-[46rem] font-epilogue text-[16px] leading-7 text-ink-muted">
                DayOut uses AI to turn a few simple preferences into a realistic day plan from where
                to go to what to do next.
              </p>
            </div>
          </CaseFrame>
        </section>

        <section className="bg-ink py-16 text-white md:py-20" aria-labelledby="ia">
          <CaseFrame>
            <p
              className="text-center font-epilogue text-[12px] font-bold tracking-[1.8px] uppercase"
              style={{ color: gold }}
            >
              Information architecture
            </p>
            <h2
              id="ia"
              className="mt-3 text-center font-literata text-[36px] font-bold md:text-[48px]"
            >
              Three steps. One complete day.
            </h2>
            <p className="mx-auto mt-4 max-w-[40rem] text-center font-epilogue text-[16px] leading-7 text-white/75">
              The app is structured around a simple three-step flow — set the context, let AI build
              the day, then make it yours.
            </p>
            <p className="mx-auto mt-8 w-fit rounded-full border border-white/30 px-5 py-2 font-epilogue text-[14px]">
              DayOut
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                ["01 · Set Context", context],
                ["02 · Build the Day", build],
                ["03 · Make It Yours", yours],
              ].map(([title, items]) => (
                <div key={title as string} className="space-y-3">
                  <p
                    className="rounded-lg border px-3 py-2 text-center font-epilogue text-[14px] font-semibold"
                    style={{ borderColor: gold }}
                  >
                    {title as string}
                  </p>
                  {(items as string[]).map((item) => (
                    <p
                      key={item}
                      className="rounded-lg bg-white/10 px-3 py-2 text-center font-epilogue text-[14px]"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="py-16 md:py-20" aria-labelledby="miko">
          <CaseFrame className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div>
              <Eyebrow color="#eceae4">Design</Eyebrow>
              <h2
                id="miko"
                className="mt-5 font-literata text-[36px] leading-tight font-bold md:text-[44px]"
              >
                Meet Miko your AI day-out companion
              </h2>
              <p className="mt-5 font-epilogue text-[16px] leading-7 text-ink-muted">
                Miko is the AI assistant in DayOut App. Miko turns a few simple inputs into a day
                that feels thoughtfully planned.
              </p>
              <p className="mt-4 font-epilogue text-[16px] leading-7 text-ink-muted">
                The name is personal - Miko is inspired by Manik, my husband, who was also part of
                the real-life problem that sparked DayOut. The idea was to make the experience feel
                less like using a planner and more like having someone who knows how to plan a good
                day with you.
              </p>
            </div>
            <ol className="space-y-5 border border-ink/15 p-6">
              <li>
                <p className="font-fira text-[13px] font-bold">01 Understand</p>
                <p className="mt-1 font-epilogue text-[15px] leading-6 text-ink-muted">
                  where you want to go, who you&apos;re with and what you&apos;re comfortable
                  spending.
                </p>
              </li>
              <li>
                <p className="font-fira text-[13px] font-bold">02 Curate</p>
                <p className="mt-1 font-epilogue text-[15px] leading-6 text-ink-muted">
                  activities, food and experiences that fit your context.
                </p>
              </li>
              <li>
                <p className="font-fira text-[13px] font-bold">03 Adapt</p>
                <p className="mt-1 font-epilogue text-[15px] leading-6 text-ink-muted">
                  swap, remove or refine anything until the day feels right.
                </p>
              </li>
              <li className="font-literata text-[18px] leading-7 font-bold">
                From &quot;Where should we go?&quot; to &quot;Here&apos;s your day.&quot;
              </li>
            </ol>
          </CaseFrame>
        </section>

        <section className="pb-8" aria-labelledby="questions">
          <CaseFrame>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-epilogue text-[12px] font-bold tracking-[1.6px] text-ink-muted uppercase">
                  visual design
                </p>
                <h2 id="questions" className="mt-2 font-literata text-[40px] font-bold">
                  UI Design
                </h2>
              </div>
              <ul className="flex gap-2 font-epilogue text-[13px]">
                {["Figma Make", "ChatGPT", "Figma"].map((tool) => (
                  <li key={tool} className="rounded-full border border-line px-3 py-1">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 grid items-center gap-8 xl:grid-cols-[340px_minmax(0,1fr)]">
              <Shot
                src="/images/case-studies/miko/questions-phone.png"
                alt="Phone asking Where would you like to go? with Talk to Miko and city choices."
                width={340}
                height={640}
              />
              <div>
                <h3 className="font-literata text-[32px] font-bold">
                  3 essential questions. 1 optional detail.
                </h3>
                <p className="mt-3 font-epilogue text-[16px] leading-7 text-ink-muted">
                  Miko asks for destination, group size, and budget—the constraints that shape a
                  realistic day. Starting point and transport stay optional, so users can move
                  forward even if they haven’t figured out every detail.
                </p>
                <div className="mt-6 rounded-2xl border border-[#d9e4f2] bg-[#f7fbff] p-5">
                  <div className="flex flex-wrap items-center gap-2 font-epilogue text-[14px]">
                    <span className="mr-2 text-[12px] text-ink-muted">3 required inputs</span>
                    {["Where", "Who", "Budget"].map((step) => (
                      <span key={step} className="rounded-full bg-[#f6e7a8] px-4 py-2">
                        {step}
                      </span>
                    ))}
                    <span className="px-2" aria-hidden>
                      →
                    </span>
                    <span className="rounded-full bg-[#e7eef8] px-4 py-2">Getting There</span>
                    <span className="px-2" aria-hidden>
                      →
                    </span>
                    <span className="rounded-full bg-[#d9f3c8] px-4 py-2">Plan</span>
                  </div>
                  <p className="mt-2 text-right font-epilogue text-[12px] text-ink-muted">
                    Optional · Skip travel details
                  </p>
                </div>
              </div>
            </div>
          </CaseFrame>
        </section>

        <section className="py-12" aria-labelledby="plan">
          <CaseFrame>
            <h2
              id="plan"
              className="text-center font-literata text-[32px] font-bold md:text-[40px]"
            >
              A plan, not a list of places.
            </h2>
            <p className="mx-auto mt-3 max-w-[40rem] text-center font-epilogue text-[16px] leading-7 text-ink-muted">
              Miko turns your inputs into a complete day, balancing places, timing, travel and
              spend. It&apos;s more than recommendations; it&apos;s a plan you can actually follow.
            </p>
            <div className="mx-auto mt-8 max-w-[900px]">
              <Shot
                src="/images/case-studies/miko/itinerary-phones.png"
                alt="Miko's plan for a day in Tokyo, with a place-details card for Ichiran Ramen."
                width={1010}
                height={660}
              />
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {planPoints.map((point) => (
                <article key={point.n}>
                  <p className="font-fira text-[13px] font-bold" style={{ color: gold }}>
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

        <section className="py-12" aria-labelledby="nextday">
          <CaseFrame className="grid items-center gap-8 xl:grid-cols-[minmax(0,1fr)_760px]">
            <div>
              <h2 id="nextday" className="font-literata text-[36px] leading-tight font-bold">
                Designed for the next day, too
              </h2>
              <p className="mt-4 font-epilogue text-[16px] leading-7 text-ink-muted">
                DayOut doesn&apos;t stop at creating an itinerary. Saved plans and personal
                preferences make it easier to revisit a day and shape the next one.
              </p>
            </div>
            <Shot
              src="/images/case-studies/miko/saved-phones.png"
              alt="My Day with finalised day-out plans, and a Profile screen for user info."
              width={690}
              height={608}
            />
          </CaseFrame>
          <CaseFrame>
            <div className="mt-4 grid gap-4 font-epilogue text-[15px] leading-6 md:grid-cols-2">
              <div>
                <p className="font-semibold text-ink">My Day · Finalised day out plans</p>
                <p className="text-ink-muted">
                  Keep your plans ready. Save finalized itineraries and come back to them whenever
                  you&apos;re ready to go.
                </p>
              </div>
              <div>
                <p className="font-semibold text-ink">Profile · User info</p>
                <p className="text-ink-muted">
                  Make future plans more personal. Set preferences and keep shared planning context
                  in one place.
                </p>
              </div>
            </div>
          </CaseFrame>
        </section>

        <section className="py-16" aria-labelledby="future">
          <CaseFrame>
            <Eyebrow color="#e4ddf5">future scope</Eyebrow>
            <h2 id="future" className="mt-5 font-literata text-[36px] font-bold md:text-[48px]">
              Where DayOut could go next
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {future.map((item) => (
                <article key={item.n}>
                  <p className="font-fira text-[13px] font-bold" style={{ color: gold }}>
                    {item.n} <span className="font-epilogue text-ink">{item.title}</span>
                  </p>
                  <p className="mt-2 font-epilogue text-[15px] leading-6 text-ink-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>
        <StatusPill label="Case study: interaction design" dot="#d7f0c4" />
      </main>
    </article>
  );
}
