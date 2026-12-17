import { CaseFrame, CaseNav, Eyebrow, Shot, StatusPill } from "@/components/case-study/chrome";

const blue = "#24489C";
const button = "#6088D8";

const goals = [
  {
    n: "01",
    text: "Enable new customer segments to create campaigns independently.",
    rotate: "-rotate-6",
    className: "top-[78px] left-0 bg-[#f6eefc]",
  },
  {
    n: "02",
    text: "Reduce dependency on managed-service teams for minor projects.",
    rotate: "rotate-2",
    className: "top-[150px] left-[330px] bg-[#e7f6e4]",
  },
  {
    n: "03",
    text: "Preserve enterprise-grade customization for complex use cases.",
    rotate: "rotate-3",
    className: "top-[24px] right-0 bg-[#eef3fb]",
  },
];

const challenges = [
  "Self-serve workflow",
  "Simplicity vs. Structure",
  "Templates: Industries & Use-cases",
  "Introducing interactivity & personalization efficiently",
  "Pricing & Analytics",
];

const personas = [
  {
    n: "01",
    title: "Solopreneurs",
    segment: "SEGMENT ALPHA",
    bar: "bg-[#c4ecb0]",
    chips: ["INDEPENDENT CREATION", "TEMPLATE-DRIVEN WORKFLOWS", "NO TECHNICAL SETUP"],
  },
  {
    n: "02",
    title: "Startups",
    segment: "SEGMENT BETA",
    bar: "bg-[#b7e38a]",
    chips: ["FAST EXECUTION", "REUSABLE WORKFLOWS", "REDUCED DEPENDENCY"],
  },
  {
    n: "03",
    title: "SMB Marketing",
    segment: "ENTERPRISE LITE",
    bar: "bg-[#8fd0c6]",
    chips: ["SCALE DISTRIBUTION", "TRACK PERFORMANCE", "CONTENT + ANALYTICS"],
  },
];

const inquiries = [
  {
    k: "INQUIRY 01",
    text: "Establish stakeholder expectations.",
    dark: true,
  },
  {
    k: "INQUIRY 02",
    text: "Learn current process to simplify it.",
    dark: false,
  },
  {
    k: "INQUIRY 03",
    text: "Identify inconveniences, frustrations,& pain points of potential users & internal teams.",
    dark: true,
  },
  {
    k: "INQUIRY 04",
    text: "Learn about competitor offerings or related SaaS products in the Indian & global markets.",
    dark: false,
  },
];

const voices = [
  {
    tag: "CEO · VISION",
    tagBg: "bg-[#f3c1ea]",
    quote:
      "My priority is scalability. The platform must handle exponential growth without human intervention.",
    card: "bg-surface",
  },
  {
    tag: "FOUNDER · UX",
    tagBg: "bg-surface",
    quote:
      "Keep it simple. Design should take away complexity and guide users to the next meaningful step.",
    card: "bg-[#e7f3e4]",
  },
  {
    tag: "CTO · CAPABILITY",
    tagBg: "bg-[#d5d8ee]",
    quote:
      "Users need to bulk personalize interactive videos. The engine must be robust and invisible.",
    card: "bg-surface",
  },
];

const pain = [
  {
    who: "SOLOPRENEURS",
    source: "Stakeholder interviews + secondary research",
    problem: "Had content, no way to use it",
    points: [
      "Testimonials, before-after visuals, product stories",
      "No way to turn them into customer-facing experiences",
      "Dependent on external help to launch even simple experiences",
    ],
    card: "border-b border-ink bg-[#f2f2f2] xl:border-r",
  },
  {
    who: "startups",
    source: "Stakeholder interviews + platform reviews",
    problem: "Speed vs dependency gap",
    points: [
      "Needed to onboard, pitch, and engage customers quickly",
      "External execution was costly and slowed them down",
      "No reusable structure to scale content",
    ],
    card: "border-b border-ink bg-surface xl:border-b",
  },
  {
    who: "SMB MARKETING TEAMS",
    source: "Stakeholder interviews + secondary research",
    problem: "Content was sent, but impact was unclear",
    points: [
      "Content was distributed across channels, but insights were fragmented",
      "Limited visibility into how users engaged with content",
      "Unable to leverage personalized and interactive experiences as a differentiator",
    ],
    card: "border-b border-ink bg-[#f7d6ef] xl:border-r xl:border-b-0",
  },
];

const architectures = [
  {
    n: "01",
    title: "SCENE-BASED WORKFLOW",
    note: "Focus on structured progression",
    tone: "bg-[#f6e8f4]",
    strength: "Clear progression, easier for first-time users, better scene visibility.",
    limit:
      "Interaction logic felt secondary, too dependent on scenes, multiple panels competed for attention.",
    foot: "LOW FLEXIBILITY",
    good: false,
  },
  {
    n: "02",
    title: "MINIMAL WORKFLOW",
    note: "Focus on simplicity and canvas",
    tone: "bg-[#eceaf8]",
    strength: "Cleaner interface, greater canvas focus, reduced perceived complexity.",
    limit:
      "Interaction states became less discoverable, workflow continuity weakened, timing and playback logic lacked clarity.",
    foot: "HIDDEN COMPLEXITY",
    good: false,
  },
  {
    n: "03",
    title: "FINAL ARCHITECTURE",
    note: "Contextual editing with progressive disclosure",
    tone: "bg-[#d9f3c8]",
    strength:
      "Tools and settings are revealed in context, enabling advanced interactions without overwhelm.",
    limit: "Scalable architecture that supports complex use cases while staying simple to use.",
    foot: "SCALABLE ARCHITECTURE",
    good: true,
  },
];

function Bullet({ children }: { children: string }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-current" />
      <span>{children}</span>
    </li>
  );
}

export function VspagyStudy() {
  return (
    <article className="bg-surface text-ink">
      <CaseNav accent={button} />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden" aria-labelledby="vspagy-title">
          <p
            aria-hidden
            className="pointer-events-none absolute top-16 -left-6 font-literata text-[180px] leading-none font-bold text-ink/[0.04] select-none md:text-[240px]"
          >
            CASE
          </p>
          <CaseFrame className="relative py-16 md:py-20 xl:pt-24 xl:pb-28">
            <Eyebrow color="#b7c4f3">PRODUCT DESIGN • SAAS</Eyebrow>
            <h1
              id="vspagy-title"
              className="mt-6 font-literata text-[44px] leading-[1.02] font-bold tracking-[-1px] md:text-[64px]"
            >
              Designing a Self-Serve
              <br className="hidden md:block" />
              <span className="md:block" style={{ color: blue }}>
                Ecosystem.
              </span>
            </h1>
            <div className="mt-12 grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_1px_400px] xl:gap-12">
              <div>
                <h2 className="font-epilogue text-[13px] font-bold tracking-[2px] text-ink uppercase">
                  Business context
                </h2>
                <p className="mt-4 max-w-[38rem] font-epilogue text-[16px] leading-[28px] text-ink-muted">
                  VSPAGY delivered personalized, interactive experiences through a managed-service
                  model. The company operated primarily as a B2B managed service, where internal
                  teams handled end-to-end campaign execution. As the company expanded into SMB and
                  B2C, even low-complexity work relied on the same pipeline, limiting scalability.
                  This project introduced a SaaS layer to enable self-serve creation for SMB and B2C
                  users.
                </p>
              </div>
              <div aria-hidden className="hidden bg-ink/25 xl:block" />
              <aside className="relative border border-ink/15 bg-surface p-8 shadow-[0_8px_24px_#0000000a] md:p-10">
                <span
                  aria-hidden
                  className="absolute -top-4 -right-4 hidden size-12 xl:block"
                  style={{ backgroundColor: button }}
                />
                <h2 className="font-epilogue text-[12px] font-bold tracking-[1.6px] text-ink-muted uppercase">
                  My role - UI/UX Designer
                </h2>
                <ul className="mt-4 space-y-2 font-epilogue text-[15px] leading-6 text-ink">
                  <Bullet>Co-led End-to-End Design Process</Bullet>
                  <Bullet>Content Creation & UX Writing</Bullet>
                </ul>
                <h3 className="mt-8 font-epilogue text-[12px] font-bold tracking-[1.6px] text-ink-muted uppercase">
                  team collabs
                </h3>
                <ul className="mt-3 font-epilogue text-[15px] leading-6 text-ink">
                  <Bullet>Designers(x1), Frontend Engineers, Backend Engineers</Bullet>
                </ul>
                <h3 className="mt-8 font-epilogue text-[12px] font-bold tracking-[1.6px] text-ink-muted uppercase">
                  duration
                </h3>
                <ul className="mt-3 font-epilogue text-[15px] leading-6 text-ink">
                  <Bullet>9 months</Bullet>
                </ul>
              </aside>
            </div>
          </CaseFrame>
        </section>

        <section className="bg-surface py-16 md:py-20" aria-labelledby="saas-initiative">
          <CaseFrame>
            <h2
              id="saas-initiative"
              className="text-center font-literata text-[40px] leading-tight font-bold md:text-[52px]"
            >
              The SAAS Initative
            </h2>
            <div className="relative mx-auto mt-8 hidden h-[360px] max-w-[1040px] xl:block">
              {goals.map((goal) => (
                <article
                  key={goal.n}
                  className={`absolute w-[340px] border border-ink/10 p-6 shadow-[0_16px_30px_#00000014] ${goal.className} ${goal.rotate}`}
                >
                  <p className="font-epilogue text-[18px] leading-[28px] text-ink">{goal.text}</p>
                  <p className="absolute -top-3 -right-3 grid size-12 place-items-center bg-ink font-fira text-[16px] font-bold text-white">
                    {goal.n}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-10 grid gap-6 xl:hidden">
              {goals.map((goal) => (
                <article
                  key={goal.n}
                  className={`relative border border-ink/10 p-6 shadow-[0_10px_24px_#0000000a] ${goal.className}`}
                >
                  <p className="font-fira text-[14px] font-bold">{goal.n}</p>
                  <p className="mt-3 font-epilogue text-[16px] leading-7 text-ink">{goal.text}</p>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="py-8 md:py-12" aria-labelledby="design-challenge">
          <CaseFrame className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_420px]">
            <div>
              <Eyebrow color="#d5dcf3">Design challenge</Eyebrow>
              <h2
                id="design-challenge"
                className="mt-6 max-w-[16ch] font-literata text-[36px] leading-[1.12] font-bold md:text-[48px]"
              >
                <span style={{ color: blue }}>
                  The challenge was to enable non-technical users to independently create
                </span>{" "}
                personalized & interactive experiences.
              </h2>
              <p className="mt-8 max-w-[36rem] font-epilogue text-[18px] leading-8 text-ink">
                This required defining a self-serve system around five core areas
              </p>
              <div className="mt-4 h-1 w-24" style={{ backgroundColor: blue }} />
            </div>
            <ol className="border border-ink/10 bg-surface">
              {challenges.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-4 border-b border-line px-6 py-4 font-epilogue text-[16px] last:border-b-0"
                >
                  <span className="font-fira text-[14px] font-bold text-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </CaseFrame>
        </section>

        <section className="py-16 md:py-20" aria-labelledby="personas">
          <CaseFrame>
            <Eyebrow color="#e7e7ea">Designing for</Eyebrow>
            <h2 id="personas" className="mt-4 font-literata text-[40px] font-bold md:text-[52px]">
              Primary User Groups
            </h2>
            <div className="mt-8 space-y-4">
              {personas.map((persona) => (
                <article
                  key={persona.n}
                  className="relative flex overflow-hidden border border-ink/10 bg-surface shadow-[0_8px_20px_#0000000d]"
                >
                  <div className={`w-1.5 ${persona.bar}`} />
                  <div className="flex flex-1 flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:px-8">
                    <div className="relative min-w-[220px]">
                      <p
                        aria-hidden
                        className="pointer-events-none absolute -top-3 -left-1 font-literata text-[64px] leading-none font-bold text-ink/[0.06]"
                      >
                        {persona.n}
                      </p>
                      <h3 className="relative font-literata text-[28px] font-bold">
                        {persona.title}
                      </h3>
                      <p className="relative font-epilogue text-[11px] tracking-[1.4px] text-ink-muted uppercase">
                        {persona.segment}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-x-5 gap-y-2">
                      {persona.chips.map((chip) => (
                        <li
                          key={chip}
                          className="inline-flex items-center gap-2 font-epilogue text-[11px] font-semibold tracking-[0.6px] text-ink"
                        >
                          <span
                            aria-hidden
                            className="grid size-4 place-items-center rounded-full border border-ink text-[9px]"
                          >
                            ✓
                          </span>
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="py-8 md:py-12" aria-labelledby="research">
          <CaseFrame>
            <h2 id="research" className="font-literata text-[40px] font-bold md:text-[52px]">
              Research Objectives
            </h2>
            <p className="mt-3 font-epilogue text-[12px] font-bold tracking-[2px] text-ink-muted uppercase">
              | Primary & secondary
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {inquiries.map((item) => (
                <article
                  key={item.k}
                  className={`min-h-[180px] p-6 ${item.dark ? "bg-ink text-white" : "border border-ink/10 bg-surface text-ink"}`}
                >
                  <p className="font-epilogue text-[11px] font-bold tracking-[1.4px] uppercase opacity-70">
                    {item.k}
                  </p>
                  <p className="mt-4 font-literata text-[20px] leading-7 font-bold">{item.text}</p>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="py-16" aria-labelledby="stakeholders">
          <CaseFrame>
            <h2 id="stakeholders" className="font-literata text-[40px] font-bold md:text-[52px]">
              01. Stakeholder Expectations
            </h2>
            <div className="mt-10 grid gap-6 xl:grid-cols-3">
              {voices.map((voice) => (
                <article
                  key={voice.tag}
                  className={`flex min-h-[320px] flex-col p-8 ${voice.card}`}
                >
                  <p
                    className={`w-fit px-3 py-1 font-epilogue text-[11px] font-bold tracking-[1px] uppercase ${voice.tagBg}`}
                  >
                    {voice.tag}
                  </p>
                  <p className="mt-6 font-literata text-[20px] leading-8">{voice.quote}</p>
                </article>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section aria-label="Current process">
          <div className="mx-auto w-full max-w-[1280px]">
            <Shot
              src="/images/case-studies/vspagy/current-process.png"
              alt='02. Current Process. The linear bottleneck. Quote: "Every request, simple or complex, followed the same manual pipeline." A fundamental threat to business scalability.'
              width={1280}
              height={970}
            />
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="pain">
          <CaseFrame>
            <h2
              id="pain"
              className="max-w-[18ch] font-literata text-[36px] leading-tight font-bold md:text-[48px]"
            >
              03. Designing for Reality: Users & Pain Points
            </h2>
            <div className="mt-10 grid border border-ink xl:grid-cols-2">
              {pain.map((card) => (
                <article key={card.who} className={`p-8 ${card.card}`}>
                  <p className="font-epilogue text-[12px] tracking-[0.4px] text-ink-muted">
                    {card.source}
                  </p>
                  <h3 className="mt-3 font-epilogue text-[14px] font-bold tracking-[1.4px] uppercase">
                    {card.who}
                  </h3>
                  <p className="mt-2 font-epilogue text-[16px] text-ink">{card.problem}</p>
                  <ul className="mt-4 space-y-2 font-epilogue text-[15px] leading-6 text-ink-muted">
                    {card.points.map((point) => (
                      <li key={point}>→ {point}</li>
                    ))}
                  </ul>
                </article>
              ))}
              <article className="bg-[#d7f0c4] p-8">
                <p className="font-literata text-[40px] leading-none" aria-hidden>
                  “
                </p>
                <h3 className="font-literata text-[32px] font-bold">Shared Insight</h3>
                <p className="mt-4 font-epilogue text-[16px] leading-7">
                  Users had content and intent but, they lacked a system to independently create
                  meaningful, personalized and interactive experiences.
                </p>
              </article>
            </div>
            <article className="mt-4 bg-ink p-8 text-white">
              <h3 className="font-epilogue text-[14px] font-bold tracking-[1.6px] uppercase">
                vspagy internal teams
              </h3>
              <ul className="mt-4 grid gap-3 font-epilogue text-[15px] leading-6 md:grid-cols-2">
                <li>→ Every request, simple or complex, followed the same pipeline</li>
                <li>→ No way to offload or prioritise effectively</li>
                <li>→ Repeatable work consumed high-value team bandwidth</li>
                <li>
                  → The existing platform was complex and required constant training to operate
                </li>
              </ul>
            </article>
          </CaseFrame>
        </section>

        <section aria-label="Competitive landscape, global versus Indian SaaS adoption">
          <div className="mx-auto w-full max-w-[1280px]">
            <Shot
              src="/images/case-studies/vspagy/competitive-landscape.png"
              alt="04. Competitive Landscape, slide i. Global SaaS adoption prefers self-serve sign-up, subscriptions, and documentation. Indian SaaS adoption expects guided onboarding, is price-sensitive, prefers templates, and builds trust through testimonials. Key observation: global users are comfortable with self-serve systems, while Indian users rely more on guided and structured workflows."
              width={1280}
              height={890}
            />
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="mvp">
          <CaseFrame>
            <h2 id="mvp" className="font-literata text-[40px] font-bold md:text-[52px]">
              Product MVP & design
            </h2>
            <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_280px]">
              <p className="max-w-[40rem] font-epilogue text-[18px] leading-8 text-ink-muted">
                The platform was designed as a guided self-serve system enabling users to start with
                templates, create personalized and interactive experiences, and independently
                distribute campaigns.
              </p>
              <ul className="space-y-3 font-epilogue text-[13px] font-bold tracking-[1px] text-ink uppercase">
                <li>Component-based editing</li>
                <li>Timeline-aware interactions</li>
                <li>Contextual configuration panels</li>
              </ul>
            </div>
            <p className="mt-12 font-epilogue text-[12px] font-bold tracking-[2px] text-ink-muted uppercase">
              | mvp & happy path
            </p>
            <div className="mt-4">
              <Shot
                src="/images/case-studies/vspagy/happy-path.png"
                alt="Happy path from user login and template repository through choose process, project setup, editor, campaign creation, personalized links, and download and share."
                width={1184}
                height={280}
              />
            </div>
          </CaseFrame>
        </section>

        <section className="pb-16" aria-labelledby="architecture">
          <CaseFrame>
            <h2 id="architecture" className="font-literata text-[40px] font-bold md:text-[48px]">
              01. Editor Architecture
            </h2>
            <p className="mt-4 max-w-[60rem] font-epilogue text-[16px] leading-7 text-ink-muted">
              Explored multiple workflow models to balance power and simplicity. The goal was an
              editor that feels simple to start with, yet powerful when needed.
            </p>
            <div className="mt-10 grid gap-8 xl:grid-cols-3">
              {architectures.map((item) => (
                <article key={item.n}>
                  <div className="flex items-start gap-4">
                    <p className={`px-3 py-2 font-fira text-[18px] font-bold ${item.tone}`}>
                      {item.n}
                    </p>
                    <div>
                      <h3 className="font-epilogue text-[14px] font-bold tracking-[0.8px]">
                        {item.title}
                      </h3>
                      <p className="font-epilogue text-[14px] text-ink-muted">{item.note}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-6">
              <Shot
                src="/images/case-studies/vspagy/architecture-diagrams.png"
                alt="Diagrams of the scene-based workflow, the minimal workflow, and the final architecture."
                width={1184}
                height={260}
              />
            </div>
            <div className="mt-8 grid gap-8 xl:grid-cols-3">
              {architectures.map((item) => (
                <div key={item.foot} className="font-epilogue text-[15px] leading-6 text-ink-muted">
                  <p className="font-bold tracking-[1px] text-ink uppercase">
                    {item.good ? "Strength" : "Strength"}
                  </p>
                  <p className="mt-2">{item.strength}</p>
                  <p className="mt-4 font-bold tracking-[1px] text-ink uppercase">
                    {item.good ? "Outcome" : "Limitation"}
                  </p>
                  <p className="mt-2">{item.limit}</p>
                  <p
                    className={`mt-6 border px-4 py-3 text-center text-[12px] font-bold tracking-[1px] uppercase ${item.good ? "border-[#b7e38a] bg-[#f3fbea]" : "border-line"}`}
                  >
                    {item.good ? "✓ " : "✕ "}
                    {item.foot}
                  </p>
                </div>
              ))}
            </div>
          </CaseFrame>
        </section>

        <section className="pb-8" aria-labelledby="style">
          <CaseFrame>
            <h2 id="style" className="font-literata text-[40px] font-bold md:text-[48px]">
              02. Design Style & Interface
            </h2>
            <div className="mt-8">
              <Shot
                src="/images/case-studies/vspagy/design-system.png"
                alt="VSPAGY design system: color palette, buttons, icon library, navigation, typography set in Inter, input states, and a modal."
                width={1184}
                height={1120}
              />
            </div>
          </CaseFrame>
        </section>

        <section className="py-12" aria-labelledby="signup">
          <CaseFrame className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <h2 id="signup" className="font-literata text-[32px] font-bold">
                Sign Up & Onboarding Flow
              </h2>
              <p className="mt-4 max-w-[40rem] font-epilogue text-[16px] leading-7 text-ink-muted">
                A streamlined mobile experience designed to take users from sign up to their first
                interaction with VSPAGY.
              </p>
              <ul className="mt-6 space-y-3 font-epilogue text-[16px] leading-7">
                <li>
                  <span className="font-bold">Simple sign up</span> — Kept registration quick and
                  straightforward.
                </li>
                <li>
                  <span className="font-bold">User Details</span> — Captured industry & organisation
                  details to understand user needs.
                </li>
                <li>
                  <span className="font-bold">Guided Activation</span> — Introduced credits and how
                  they work.
                </li>
                <li>
                  <span className="font-bold">Quick Start</span> — Took users straight to the
                  Template Library.
                </li>
              </ul>
              <p className="mt-6 font-epilogue text-[14px] tracking-[1px] text-ink-muted uppercase">
                Sign up → Verify → Set up → Activate → Explore
              </p>
            </div>
            <Shot
              src="/images/case-studies/vspagy/onboarding-phone.png"
              alt="Phone showing the VSPAGY sign-up screen, Start your 30 days free trial."
              width={360}
              height={660}
            />
          </CaseFrame>
        </section>

        <section className="py-12" aria-labelledby="library">
          <CaseFrame>
            <h2 id="library" className="text-center font-literata text-[32px] font-bold">
              Template Library & Editor
            </h2>
            <p className="mx-auto mt-4 max-w-[46rem] text-center font-epilogue text-[16px] leading-7 text-ink-muted">
              Upon entering the Template Library, users will find a diverse range of templates
              tailored to various industries. They can choose a template and customize it using the
              interactive and personalized VSPAGY editor.
            </p>
            <div className="mt-8">
              <Shot
                src="/images/case-studies/vspagy/editor-laptop.png"
                alt="MacBook showing the VSPAGY template editor with a canvas, component library, and configuration panel."
                width={1140}
                height={730}
              />
            </div>
          </CaseFrame>
        </section>

        <section className="py-12" aria-labelledby="analytics">
          <CaseFrame>
            <h2 id="analytics" className="text-center font-literata text-[32px] font-bold">
              Project Creation, Analytics, & Dashboard
            </h2>
            <p className="mx-auto mt-4 max-w-[46rem] text-center font-epilogue text-[16px] leading-7 text-ink-muted">
              Once the user creates a project from their edited or chosen template and it goes live,
              they can review its performance in Analytics. A summarised dashboard of all templates
              is always accessible from the menu.
            </p>
            <div className="mt-8">
              <Shot
                src="/images/case-studies/vspagy/project-screens.png"
                alt="Project and campaign creation screen beside the project analytics table."
                width={1160}
                height={460}
              />
            </div>
            <p className="mt-10 text-center font-epilogue text-[12px] font-bold tracking-[2px] text-ink-muted uppercase">
              | summary dashboard
            </p>
            <div className="mx-auto mt-4 max-w-[680px]">
              <Shot
                src="/images/case-studies/vspagy/summary-dashboard.png"
                alt="VSPAGY summary dashboard with project performance, play duration, and top campaigns."
                width={680}
                height={1180}
              />
            </div>
          </CaseFrame>
        </section>

        <section className="py-16" aria-labelledby="outcome">
          <CaseFrame>
            <div className="grid gap-10 border border-ink/10 p-8 md:p-12 xl:grid-cols-[minmax(0,1fr)_1fr]">
              <div>
                <h2 id="outcome" className="font-literata text-[48px] leading-tight font-bold">
                  Outcome & Reflection
                </h2>
                <p className="mt-6 max-w-[28rem] font-epilogue text-[18px] leading-8 text-ink-muted">
                  The project reinforced that good product design can establish the foundation for
                  scale, but business readiness ultimately determines whether that scale happens.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="border-l-2 border-ink pl-4">
                  <p className="font-literata text-[64px] leading-none font-bold">3</p>
                  <p className="mt-2 font-epilogue text-[12px] font-bold tracking-[1px] uppercase">
                    internal teams
                  </p>
                  <p className="mt-1 font-epilogue text-[14px] leading-6 text-ink-muted">
                    Beta validated across production, operations and development
                  </p>
                </div>
                <div className="border-l-2 border-ink pl-4">
                  <p className="font-literata text-[64px] leading-none font-bold">5</p>
                  <p className="mt-2 font-epilogue text-[12px] font-bold tracking-[1px] uppercase">
                    Core workflow stages
                  </p>
                  <p className="mt-1 font-epilogue text-[14px] leading-6 text-ink-muted">
                    From template creation to analytics
                  </p>
                </div>
                <div className="border-l-2 border-ink pl-4">
                  <p className="font-literata text-[64px] leading-none font-bold">1</p>
                  <p className="mt-2 font-epilogue text-[12px] font-bold tracking-[1px] uppercase">
                    Self-serve foundation
                  </p>
                  <p className="mt-1 font-epilogue text-[14px] leading-6 text-ink-muted">
                    Architecture established for future SaaS rollout
                  </p>
                </div>
              </div>
            </div>
          </CaseFrame>
        </section>
        <StatusPill label="Case study: interaction design" dot="#b7e38a" />
      </main>
    </article>
  );
}
