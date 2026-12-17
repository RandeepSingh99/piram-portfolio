import type { Metadata } from "next";
import { IciciStudy } from "@/components/case-study/icici-study";
import { projectByHref } from "@/content/site";

const project = projectByHref("/work/icici-bank-offers");

export const metadata: Metadata = {
  title: project.title,
  description:
    "ICICI Bank's Offers platform enables customers to discover personalized merchant deals based on their banking products and preferences. The project focused on redesigning the platform to improve discoverability and usability while preserving existing business logic.",
};

export default function IciciPage() {
  return <IciciStudy />;
}
