const quotes = [
  {
    q: "OmniBid surfaced 14 GeM tenders our analysts had missed in a single week. The BOQ gap detection alone paid back our annual contract.",
    n: "Rajesh Menon",
    r: "VP Procurement, Tier-1 EPC Contractor",
    metric: "+38%",
    metricLabel: "win rate Q1",
  },
  {
    q: "We replaced four separate tools — Minaions, ContraVault, a Python scraper, and a WhatsApp BSP. Procurement Ops finally has one source of truth.",
    n: "Priya Sundaram",
    r: "Head of Bid Management, CPSE",
    metric: "4 → 1",
    metricLabel: "tools consolidated",
  },
  {
    q: "The agentic RFI drafts read like our senior estimator wrote them. We submit pre-bid queries on Day 1 instead of Day 7.",
    n: "Vikram Shah",
    r: "Director, MSME Civil Contractor",
    metric: "6×",
    metricLabel: "faster pre-bid cycle",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 border-t border-border bg-surface/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan mb-4">/ Voices from the field</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Trusted by <span className="font-serif text-amber">bidders</span> who refuse to lose.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((t) => (
            <figure
              key={t.n}
              className="rounded-3xl border border-border bg-surface-elevated p-8 flex flex-col shadow-[0_4px_20px_-8px_oklch(0.18_0.02_250/0.08)]"
            >
              <div className="font-serif text-5xl text-cyan/40 leading-none mb-2">"</div>
              <blockquote className="text-foreground/90 leading-relaxed flex-1">{t.q}</blockquote>
              <div className="mt-6 pt-6 border-t border-border flex items-end justify-between gap-4">
                <figcaption>
                  <div className="font-semibold text-sm">{t.n}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.r}</div>
                </figcaption>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gradient-cyan leading-none">{t.metric}</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-1">{t.metricLabel}</div>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
