const groups = [
  { cat: "Procurement Portals", items: ["GeM", "CPPP", "GePNIC", "IREPS", "CRIS", "DGS&D"] },
  { cat: "Government APIs", items: ["API Setu", "DigiLocker", "Udyam", "PAN", "GSTN", "MCA21"] },
  { cat: "AI & Agents", items: ["LlamaIndex", "Vellum", "Kore.ai", "OpenAI", "Anthropic", "Mistral"] },
  { cat: "Messaging & CRM", items: ["WhatsApp Business", "Meta Flows", "Zoho", "HubSpot", "Salesforce", "Slack"] },
];

export function Integrations() {
  return (
    <section className="relative py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-amber mb-4">/ Integrations</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Plugs into your <span className="font-serif text-gradient-cyan">entire</span> bidding stack.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            24+ native connectors out of the box. REST + Webhooks for everything else.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map((g) => (
            <div key={g.cat} className="rounded-2xl border border-border bg-surface-elevated p-6 hover:shadow-[var(--shadow-elevated)] transition">
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">{g.cat}</div>
              <div className="grid grid-cols-2 gap-2">
                {g.items.map((i) => (
                  <div key={i} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground/90 text-center">
                    {i}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
