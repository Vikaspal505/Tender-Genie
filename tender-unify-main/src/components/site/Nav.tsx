export function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-cyan to-amber animate-pulse-glow" />
            <div className="absolute inset-[2px] rounded-md bg-background flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-gradient-cyan">Ω</span>
            </div>
          </div>
          <span className="font-semibold tracking-tight">OmniBid<span className="text-cyan">.AI</span></span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#modules" className="hover:text-foreground transition">Platform</a>
          <a href="#problem" className="hover:text-foreground transition">Why</a>
          <a href="#governance" className="hover:text-foreground transition">Governance</a>
          <a href="#compare" className="hover:text-foreground transition">Compare</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground transition">Sign in</button>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:bg-foreground/90 transition">
            Book Demo
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </header>
  );
}
