import heroImg from "@/assets/hero-network.jpg";

export function Hero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div
        className="absolute inset-0 opacity-50 mix-blend-screen"
        style={{ background: "var(--gradient-hero)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-3 py-1 text-xs font-mono text-muted-foreground mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
          LIVE · INDIA · ₹15 LAKH CRORE PROCUREMENT MARKET
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-[-0.04em] leading-[0.95] max-w-5xl">
          The Ultimate <span className="font-serif text-gradient-cyan">Agentic</span> Procurement &
          <br />
          Market Intelligence Platform.
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Win more government tenders on <span className="text-foreground">GeM, CPPP, and GePNIC</span>. OmniBid AI seamlessly combines Agentic RAG, anti-bot tender discovery, and WhatsApp Flows to automate your entire bidding lifecycle.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button className="group inline-flex items-center gap-2 rounded-full bg-cyan text-primary-foreground px-6 py-3.5 font-medium shadow-[var(--shadow-glow-cyan)] hover:scale-[1.02] transition">
            Book a Demo
            <span className="transition group-hover:translate-x-0.5">→</span>
          </button>
          <button className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 backdrop-blur px-6 py-3.5 font-medium hover:bg-surface transition">
            <span className="h-2 w-2 rounded-full bg-amber" />
            Calculate WhatsApp API ROI
          </button>
        </div>

        {/* Hero visual */}
        <div className="mt-20 relative rounded-3xl overflow-hidden border border-border bg-surface shadow-[var(--shadow-elevated)]">
          <img
            src={heroImg}
            alt="OmniBid AI agentic procurement intelligence visualization"
            width={1920}
            height={1080}
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />

          {/* Floating data cards */}
          <div className="absolute top-6 left-6 hidden md:block">
            <div className="rounded-xl bg-surface-elevated/95 backdrop-blur-xl border border-border shadow-[var(--shadow-elevated)] p-4 max-w-xs">
              <div className="text-[10px] font-mono text-muted-foreground mb-1">NIT.PDF · 247 PAGES</div>
              <div className="text-sm font-medium">BOQ extracted in 4.2s</div>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                32 line items · 0 gaps
              </div>
            </div>
          </div>
          <div className="absolute bottom-6 right-6 hidden md:block">
            <div className="rounded-xl bg-surface-elevated/95 backdrop-blur-xl border border-border shadow-[var(--shadow-elevated)] p-4">
              <div className="text-[10px] font-mono text-muted-foreground mb-1">DATADOME BYPASSED</div>
              <div className="text-sm font-medium flex items-center gap-2">
                <span className="text-amber">●</span> 99.4% scrape success
              </div>
            </div>
          </div>
        </div>

        {/* Logo ticker */}
        <div className="mt-16 overflow-hidden">
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            Aggregating real-time data from
          </p>
          <div className="relative">
            <div className="flex gap-12 animate-ticker whitespace-nowrap">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-12 items-center text-2xl font-semibold text-muted-foreground/60">
                  <span>GeM</span><span>·</span>
                  <span>CPPP</span><span>·</span>
                  <span>GePNIC</span><span>·</span>
                  <span>API Setu</span><span>·</span>
                  <span>DigiLocker</span><span>·</span>
                  <span>Udyam</span><span>·</span>
                  <span>OCDS</span><span>·</span>
                  <span>65+ State Portals</span><span>·</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
