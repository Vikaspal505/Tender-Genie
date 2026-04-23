export function StatsBar() {
  const stats = [
    { v: "₹15L Cr", l: "Procurement market tracked" },
    { v: "247K+", l: "Active tenders aggregated" },
    { v: "99.4%", l: "Anti-bot scrape success" },
    { v: "4.2s", l: "Avg NIT parse time" },
    { v: "65+", l: "Portals unified" },
  ];
  return (
    <section className="border-t border-b border-border bg-surface/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-2 md:grid-cols-5 gap-8">
        {stats.map((s) => (
          <div key={s.l}>
            <div className="text-3xl md:text-4xl font-bold tracking-tight text-gradient-cyan">{s.v}</div>
            <div className="mt-1 text-xs font-mono uppercase tracking-widest text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
