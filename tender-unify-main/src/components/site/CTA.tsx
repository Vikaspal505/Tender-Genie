export function CTA() {
  return (
    <section className="relative py-32 border-t border-border overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: "var(--gradient-mesh)", filter: "blur(120px)" }}
      />
      <div className="relative max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <h2 className="text-5xl md:text-7xl font-bold tracking-[-0.03em] leading-[1]">
          Win the next <span className="font-serif text-gradient-cyan">tender</span>.
          <br />Then the next thousand.
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto">
          Join MSMEs, CPSEs, and enterprise contractors automating their bidding lifecycle on OmniBid AI.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-full bg-cyan text-primary-foreground px-7 py-4 font-medium shadow-[var(--shadow-glow-cyan)] hover:scale-[1.02] transition">
            Book a Demo →
          </button>
          <button className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-7 py-4 font-medium hover:bg-surface transition">
            Calculate WhatsApp ROI
          </button>
        </div>
      </div>
    </section>
  );
}
