import { ShieldCheck, Users, TrendingUp } from 'lucide-react';

const GovernanceMoatIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-accent" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style={{stopColor: 'hsl(var(--accent))', stopOpacity: 0.3}} />
                <stop offset="100%" style={{stopColor: 'hsl(var(--accent))', stopOpacity: 0}} />
            </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="48" stroke="hsl(var(--border))" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3"/>
        <circle cx="50" cy="50" r="35" fill="url(#grad1)" />
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 20 L65 37.5 L50 55 L35 37.5 Z" stroke="currentColor" strokeWidth="1.5" fill="hsl(var(--background))" />
        <path d="M50 20 L65 37.5 L50 55 L35 37.5 Z" fill="currentColor" opacity="0.3" />
        <text x="50" y="78" textAnchor="middle" fontSize="10" fill="hsl(var(--foreground))" className="font-display font-bold tracking-wider">ΛΞVON</text>
    </svg>
)

export default function Stewardship() {
  return (
    <section id="stewardship" className="py-20 sm:py-32 border-t border-border/40">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-headline text-4xl font-bold tracking-tight">Built on a Foundation of Trust</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              ΛΞVON is structured under a steward-ownership model, legally binding it to its mission and protecting it from speculative interests.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <ShieldCheck className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-headline font-semibold">Purpose-Locked</h3>
                  <p className="text-muted-foreground">The "veto share" held by the steward foundation ensures ΛΞVON can never be sold or stray from its core purpose.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Users className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-headline font-semibold">Stakeholder-Governed</h3>
                  <p className="text-muted-foreground">Control is held by people directly involved with the mission, not outside investors seeking short-term returns.</p>
                </div>
              </div>
               <div className="flex gap-4">
                <TrendingUp className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-headline font-semibold">Profits Serve Purpose</h3>
                  <p className="text-muted-foreground">All profits are reinvested into the ecosystem, funding R&D and ensuring long-term sustainability and growth.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-sm mx-auto">
            <h3 className="font-headline text-xl font-bold text-center mb-4">The Governance Moat™</h3>
            <div className="aspect-square">
                <GovernanceMoatIcon />
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              A legal and organizational structure that protects the core mission from being compromised.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
