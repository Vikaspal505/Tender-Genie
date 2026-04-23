const modules = [
  {
    n: "01",
    tag: "Data Scraping",
    title: "Unblockable Tender Discovery",
    copy: "Powered by advanced mobile proxies (4G/5G) and Playwright stealth browsers, our engine bypasses Cloudflare, Akamai (JA3/JA4 TLS fingerprinting), Kasada, and F5 Shape Security to legally aggregate public data in real-time — fully aligned with IT Act guidelines.",
    chips: ["Cloudflare", "Akamai", "Kasada", "F5 Shape", "PerimeterX"],
  },
  {
    n: "02",
    tag: "Agentic RAG",
    title: "Document Intelligence at Bidder Speed",
    copy: "Built on advanced agent frameworks (Vellum, LlamaIndex, Kore.ai), our Multi-Agent Orchestration reads 200+ page NITs and GCC documents in seconds. It extracts BOQs, maps MSME credential gaps, and drafts Pre-Bid Queries (RFIs) automatically.",
    chips: ["NIT parser", "GCC analyzer", "BOQ extraction", "RFI drafts"],
  },
  {
    n: "03",
    tag: "Government APIs",
    title: "Procurement & API Integration",
    copy: "OmniBid natively integrates with API Setu (NeGD) to access digital public infrastructure like DigiLocker and Udyam. We align with the Open Contracting Data Standard (OCDS) for transparent, joined-up data from planning to implementation.",
    chips: ["API Setu", "DigiLocker", "Udyam", "OCDS"],
  },
  {
    n: "04",
    tag: "ML Evaluation",
    title: "Predictive Bid Evaluation",
    copy: "Move from MEAT (Most Economically Advantageous Tender) to MAT (Most Advantageous Tender). Our ML algorithms score bids using financial ratios, contractor experience, and historical win-rates — replacing biased manual scoring.",
    chips: ["MEAT → MAT", "Win probability", "Risk scoring"],
  },
  {
    n: "05",
    tag: "WhatsApp Automation",
    title: "WhatsApp Flows & Client Automation",
    copy: "Deliver app-like experiences without leaving the chat. Deploy WhatsApp Flows, Interactive Buttons, and AI Chatbots via the Business API. Optimize for the 2026 Meta per-message pricing by leveraging 24-hour free service windows for alerts, document collection, and bookings.",
    chips: ["Flows", "Interactive Buttons", "AI Chatbots", "2026 pricing"],
  },
];

export function Modules() {
  return (
    <section id="modules" className="relative py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan mb-4">/ How It Works</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Five modules. One <span className="font-serif text-gradient-cyan">agentic</span> nervous system.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Each module ships standalone — together they orchestrate the entire bidding lifecycle from discovery to award.
          </p>
        </div>

        <div className="space-y-px bg-border rounded-3xl overflow-hidden border border-border">
          {modules.map((m) => (
            <div
              key={m.n}
              className="group bg-background hover:bg-surface transition-colors p-8 md:p-12 grid md:grid-cols-12 gap-8 items-start"
            >
              <div className="md:col-span-2 flex md:flex-col gap-4 items-baseline">
                <span className="font-mono text-5xl font-bold text-gradient-cyan">{m.n}</span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{m.tag}</span>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">{m.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{m.copy}</p>
              </div>
              <div className="md:col-span-4 flex flex-wrap gap-2">
                {m.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-mono text-foreground/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
