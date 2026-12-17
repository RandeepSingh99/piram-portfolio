import type { Metadata } from "next";
import { MikoStudy } from "@/components/case-study/miko-study";
import { projectByHref } from "@/content/site";

const project = projectByHref("/work/miko-dayout");

export const metadata: Metadata = {
  title: project.title,
  description:
    "Living in NCR without being locals, deciding where to go was the hard part. That sparked DayOut: describe the day you wanted and let AI plan the rest.",
};

export default function MikoPage() {
  return <MikoStudy />;
}
