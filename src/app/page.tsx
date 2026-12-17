import { ContactSection } from "@/components/contact-section";
import { Expertise } from "@/components/expertise";
import { Hero } from "@/components/hero";
import { SelectedWork } from "@/components/selected-work";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <Expertise />
      <SelectedWork />
      <ContactSection />
    </main>
  );
}
