import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FlowSteps from "@/components/FlowSteps";
import InstitutionalTimeline from "@/components/InstitutionalTimeline";
import OperationalStandard from "@/components/OperationalStandard";
import FruitCatalog from "@/components/FruitCatalog";
import ExportSection from "@/components/ExportSection";

export default function Home() {
  return (
    <main className="bg-[#FAF9F6]">
      <Header />
      <Hero />
      <FlowSteps />
      <InstitutionalTimeline />
      <OperationalStandard />
      <FruitCatalog />
      <ExportSection />
    </main>
  );
}