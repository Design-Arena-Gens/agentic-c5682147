import { ContactPanel } from "@/components/ContactPanel";
import { FAQSection } from "@/components/FAQSection";
import { Hero } from "@/components/Hero";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { ResourceGrid } from "@/components/ResourceGrid";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-5 py-12 md:gap-14 md:py-16 lg:gap-16">
      <Hero />
      <JourneyTimeline />
      <ResourceGrid />
      <FAQSection />
      <ContactPanel />
      <footer className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
        Built for teams that want decisive, human support with just enough AI superpowers.
      </footer>
    </main>
  );
}
