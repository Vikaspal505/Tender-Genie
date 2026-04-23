type Mark = boolean | "partial";
const rows: { feature: string; omni: Mark; comps: Record<"Minaions" | "ContraVault" | "QuickBOQ" | "TenderTiger" | "BidMorning", Mark> }[] = [
  { feature: "Anti-bot Tender Scraping (Cloudflare/Akamai)", omni: true, comps: { Minaions: false, ContraVault: false, QuickBOQ: false, TenderTiger: "partial", BidMorning: false } },
  { feature: "Agentic RAG on 200+ Page NITs", omni: true, comps: { Minaions: false, ContraVault: false, QuickBOQ: "partial", TenderTiger: false, BidMorning: false } },
  { feature: "BOQ Gap & DSR Mapping", omni: true, comps: { Minaions: false, ContraVault: false, QuickBOQ: true, TenderTiger: false, BidMorning: false } },
  { feature: "Risk Heatmaps & Eligibility Scoring", omni: true, comps: { Minaions: "partial", ContraVault: true, QuickBOQ: false, TenderTiger: false, BidMorning: false } },
  { feature: "WhatsApp Flows + Business API", omni: true, comps: { Minaions: false, ContraVault: false, QuickBOQ: false, TenderTiger: false, BidMorning: false } },
  { feature: "API Setu / DigiLocker / OCDS", omni: true, comps: { Minaions: false, ContraVault: false, QuickBOQ: false, TenderTiger: false, BidMorning: false } },
  { feature: "ML-Based MEAT → MAT Evaluation", omni: true, comps: { Minaions: false, ContraVault: "partial", QuickBOQ: false, TenderTiger: false, BidMorning: false } },
];

const cols = ["Minaions", "ContraVault", "QuickBOQ", "TenderTiger", "BidMorning"] as const;

function Cell({ v }: { v: boolean | "partial" }) {
  if (v === true) return <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan/15 text-cyan font-bold">✓</span>;
  if (v === "partial") return <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber/15 text-amber font-bold">~</span>;
  return <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface text-muted-foreground/50">–</span>;
}

export function Compare() {
  return (
    <section id="compare" className="relative py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan mb-4">/ Benchmark</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            One platform replaces <span className="font-serif text-gradient-cyan">five</span> point tools.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Stop stitching together Market Intelligence, Risk Heatmaps, DSR Search, and Tender Aggregators. OmniBid AI unifies the stack.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-surface/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-5 font-medium text-muted-foreground font-mono text-xs uppercase tracking-wider">Capability</th>
                  <th className="p-5 font-medium">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan/20 to-amber/20 border border-cyan/40 px-3 py-1 text-cyan">
                      <span className="font-mono text-xs">Ω</span> OmniBid AI
                    </div>
                  </th>
                  {cols.map((c) => (
                    <th key={c} className="p-5 font-medium text-muted-foreground">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-surface/50 transition">
                    <td className="p-5 text-foreground/90">{r.feature}</td>
                    <td className="p-5 text-center"><Cell v={r.omni} /></td>
                    {cols.map((c) => (
                      <td key={c} className="p-5 text-center"><Cell v={r.comps[c]} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
