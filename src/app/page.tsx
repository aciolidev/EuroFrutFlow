import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FlowSteps from "@/components/FlowSteps";
import InstitutionalTimeline from "@/components/InstitutionalTimeline";
import FruitCatalog from "@/components/FruitCatalog";

export default function Home() {
  return (
    <main className="bg-[#FAF9F6]">
      <Header />
      <Hero />
      <FlowSteps />
      <InstitutionalTimeline />
      <FruitCatalog />
    </main>
  );
}
