export function Governance() {
  const items = [
    { t: "Identity-Based Access", d: "Granular role-based controls with audit trails for every agent action." },
    { t: "Human-in-the-Loop", d: "Critical bid submissions require human approval gates — never autopiloted." },
    { t: "Data Privacy by Design", d: "Aligned with DPDP Act, ISO 27001 controls, and regulated enterprise deployments." },
    { t: "GeM Vendor Onboarding", d: "End-to-end registration assistance — DSC mapping, MSME, and Startup compliance." },
  ];

  return (
    <section id="governance" className="relative py-32 border-t border-border overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber mb-4">/ Ecosystem & Governance</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
              Enterprise-grade <span className="font-serif text-amber">trust</span>, baked into every agent.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Compliant with emerging Agentic AI Governance Frameworks. Built for CPSEs, regulated MSMEs, and contractors operating under the strictest procurement oversight.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["DPDP Act", "ISO 27001", "OCDS", "API Setu", "GeM Verified"].map((b) => (
                <span key={b} className="rounded-full border border-amber/30 bg-amber/5 px-3 py-1 text-xs font-mono text-amber">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
            {items.map((i) => (
              <div key={i.t} className="bg-background p-6 hover:bg-surface transition">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan/30 to-amber/30 flex items-center justify-center mb-4">
                  <div className="h-2 w-2 rounded-full bg-cyan" />
                </div>
                <h3 className="font-semibold mb-2">{i.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{i.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
