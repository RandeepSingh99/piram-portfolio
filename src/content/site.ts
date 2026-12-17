/**
 * Editable portfolio content.
 * Visible strings are copied verbatim from Figma frame 162280:6827.
 * Do not add clients, metrics, achievements, social links, or résumé copy here.
 */

export const site = {
  name: "Sarabjit Kaur Bedi",
  role: "SENIOR UI/UX DESIGNER",
  metaTitle: "Sarabjit Kaur Bedi | Senior UI/UX Designer",
  bio: "I'm a Senior UI/UX Designer who believes creativity and functionality go hand in hand. With 4+ years of experience, I've worked on SaaS platforms, user flows for BFSI, retail and government clients, as well as websites, emailers, and brochures. Each project has added feathers to my cap and lessons to my journey.",
  exploreLabel: "EXPLORE MY WORK",
  talkLabel: "LET'S TALK",
  contactHeading: "Let's work together",
  contactBody:
    "I'm always excited to collaborate on meaningful design projects, SaaS challenges, and complex user flows. Let's build something exceptional.",
  email: "sarabbedi1423@gmail.com",
  emailHref: "mailto:sarabbedi1423@gmail.com",
  phone: "+91 7837858050",
  phoneHref: "tel:+917837858050",
  location: "Chandigarh, India",
  copyright: "© 2025 Sarabjit Kaur Bedi. All rights reserved. Designed for function and elegance.",
  placeholderNotice: "The full case study is being added.",
  backLabel: "Back to Portfolio",
} as const;

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
] as const;

export const skills = [
  {
    number: "01",
    title: "UI Design",
    body: "Crafting beautiful, pixel-perfect, and modern user interfaces that align perfectly with brand identities and design systems.",
    dotClassName: "bg-dot-green",
  },
  {
    number: "02",
    title: "UX Design",
    body: "Architecting logical, research-backed user journeys, interactive wireframes, and intuitive user flows to solve complex problems.",
    dotClassName: "bg-dot-pink",
  },
  {
    number: "03",
    title: "UX Writing",
    body: "Developing clear, concise, and helpful copy that guides the user effortlessly through interfaces and complex task flows.",
    dotClassName: "bg-dot-periwinkle",
  },
] as const;

export type Project = {
  title: string;
  /** Figma keeps two trailing spaces on the first tag. */
  tag: string;
  preserveTagSpace: boolean;
  body: string;
  image: string;
  imageAlt: string;
  href: "/work/vspagy" | "/work/icici-bank-offers" | "/work/miko-dayout" | null;
  chevron: string;
  thumbnailClassName: string;
};

export const projects: readonly Project[] = [
  {
    title: "VSPAGY SaaS Platform",
    tag: "B2B SAAS • CANVAS BASED EDITOR • WEBSITE  ",
    preserveTagSpace: true,
    body: "Designing a robust self-serve ecosystem to enable non-technical users to independently customize and launch personalized video campaigns.",
    image: "/homepage/img02TheSelfServePlatform.png",
    imageAlt: "",
    href: "/work/vspagy",
    chevron: "/homepage/imgChevronRight.svg",
    thumbnailClassName: "xl:aspect-auto xl:h-[206px]",
  },
  {
    title: "ICICI Bank Offers Ecosystem",
    tag: "USER RESEARCH • PRODUCT",
    preserveTagSpace: false,
    body: "Streamlining complex banking interfaces, transaction workflows, and investment journeys to optimize conversion and trust.",
    image: "/homepage/imgThumbnailArea.png",
    imageAlt: "",
    href: "/work/icici-bank-offers",
    chevron: "/homepage/imgChevronRight1.svg",
    thumbnailClassName: "xl:aspect-auto xl:h-[206.452px]",
  },
  {
    title: "Miko – AI Travel Planner",
    tag: "AI PROJECT • APP CONCEPT",
    preserveTagSpace: false,
    body: "An AI-powered city planner that turns user preferences into personalized, practical day itineraries.",
    image: "/homepage/imgThumbnailArea1.png",
    imageAlt: "",
    href: "/work/miko-dayout",
    chevron: "/homepage/imgChevronRight2.svg",
    thumbnailClassName: "xl:aspect-auto xl:h-[206.452px]",
  },
  {
    title: "Retail Campaign Design",
    tag: "MARKETING • COLLATERAL",
    preserveTagSpace: false,
    body: "Formulating cohesive visual identities across high-converting promotional emailers, brochures, and digital collateral.",
    image: "/homepage/imgThumbnailArea2.png",
    imageAlt: "Case Study Coming Up",
    href: null,
    chevron: "/homepage/imgChevronRight3.svg",
    thumbnailClassName: "xl:aspect-auto xl:h-[206.452px]",
  },
];

export function projectByHref(href: NonNullable<Project["href"]>): Project {
  const project = projects.find((item) => item.href === href);
  if (!project) {
    throw new Error(`Missing project for ${href}`);
  }
  return project;
}
