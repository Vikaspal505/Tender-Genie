export function Problem() {
  const pains = [
    {
      stat: "65+",
      label: "State portals",
      copy: "Indian public procurement is fragmented across GeM, CPPP, and over 65 state portals — manual monitoring is impossible.",
    },
    {
      stat: "₹Cr",
      label: "Lost per quarter",
      copy: "Contractors lose millions to missed corrigenda, hidden scope gaps in BOQs, and disqualifications from strict eligibility criteria.",
    },
    {
      stat: "0%",
      label: "Legacy success",
      copy: "Traditional scrapers collapse against DataDome, Akamai Bot Manager, PerimeterX, and JA3/JA4 TLS fingerprinting.",
    },
  ];

  return (
    <section id="problem" className="relative py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-amber mb-4">/ The Problem</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Manual bidding is a <span className="font-serif text-amber">leaking bucket</span> in a billion-rupee ocean.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Subjective scoring, opaque corrigenda, and bot-walled portals quietly drain pipeline value before your team writes the first proposal.
          </p>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {pains.map((p) => (
            <div key={p.label} className="bg-background p-10 hover:bg-surface transition-colors">
              <div className="text-6xl font-bold text-gradient-cyan tracking-tight">{p.stat}</div>
              <div className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">{p.label}</div>
              <p className="mt-6 text-foreground/80 leading-relaxed">{p.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
