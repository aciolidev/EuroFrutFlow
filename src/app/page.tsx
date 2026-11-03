import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FlowSteps from "@/components/FlowSteps";
import InstitutionalTimeline from "@/components/InstitutionalTimeline";

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <FlowSteps />
      <InstitutionalTimeline />
    </main>
  );
}
