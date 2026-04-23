export function Footer() {
  const groups = [
    { title: "Product", links: ["API Documentation", "Anti-Bot Success Rates", "WhatsApp Pricing Calculator", "OCDS Analytics"] },
    { title: "Company", links: ["About", "Careers", "Press", "Partners"] },
    { title: "Resources", links: ["Tender Glossary", "GeM Onboarding Guide", "Blog", "Changelog"] },
    { title: "Legal", links: ["Privacy Policy", "Terms", "DPDP Compliance", "Contact"] },
  ];

  return (
    <footer className="relative border-t border-border bg-surface/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative h-9 w-9">
                <div className="absolute inset-0 rounded-md bg-gradient-to-br from-cyan to-amber" />
                <div className="absolute inset-[2px] rounded-md bg-background flex items-center justify-center">
                  <span className="font-mono text-sm font-bold text-gradient-cyan">Ω</span>
                </div>
              </div>
              <span className="text-lg font-semibold">OmniBid<span className="text-cyan">.AI</span></span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              The agentic procurement & market intelligence platform built for India's ₹15+ lakh crore public tender economy.
            </p>
            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
              All systems operational
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {groups.map((g) => (
              <div key={g.title}>
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">{g.title}</div>
                <ul className="space-y-3">
                  {g.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-foreground/80 hover:text-cyan transition">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
          <span>© 2025 OmniBid AI · Built for Bharat's procurement future</span>
          <span>OCDS · API Setu · DPDP Compliant</span>
        </div>
      </div>
    </footer>
  );
}
