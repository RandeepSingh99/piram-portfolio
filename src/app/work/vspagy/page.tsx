import type { Metadata } from "next";
import { VspagyStudy } from "@/components/case-study/vspagy-study";
import { projectByHref } from "@/content/site";

const project = projectByHref("/work/vspagy");

export const metadata: Metadata = {
  title: project.title,
  description:
    "VSPAGY delivered personalized, interactive experiences through a managed-service model. This project introduced a SaaS layer to enable self-serve creation for SMB and B2C users.",
};

export default function VspagyPage() {
  return <VspagyStudy />;
}
