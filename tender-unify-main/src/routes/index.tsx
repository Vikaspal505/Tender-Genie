import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { StatsBar } from "@/components/site/StatsBar";
import { Problem } from "@/components/site/Problem";
import { Modules } from "@/components/site/Modules";
import { Integrations } from "@/components/site/Integrations";
import { Governance } from "@/components/site/Governance";
import { Compare } from "@/components/site/Compare";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "OmniBid AI — Agentic Procurement & Tender Intelligence for India" },
      {
        name: "description",
        content:
          "Win more government tenders on GeM, CPPP, and GePNIC. Agentic RAG, anti-bot tender discovery, and WhatsApp Flows in one unified procurement platform.",
      },
      { property: "og:title", content: "OmniBid AI — The Ultimate Agentic Procurement Platform" },
      {
        property: "og:description",
        content:
          "Automate your entire bidding lifecycle across India's ₹15 lakh crore public procurement market.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <StatsBar />
      <Problem />
      <Modules />
      <Integrations />
      <Governance />
      <Compare />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
