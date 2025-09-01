
"use client";

import React from 'react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, Users, TrendingUp, Cpu, Zap, Building } from 'lucide-react';
import Link from 'next/link';

const Section = ({ id, className, children }: { id: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`py-20 sm:py-32 border-t border-border/40 ${className}`}>
    <div className="container max-w-4xl mx-auto">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-4xl font-bold tracking-tight text-center">{children}</h2>
);

const SectionParagraph = ({ children }: { children: React.ReactNode }) => (
    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto text-center">{children}</p>
);

const TrinityPillar = ({ title, description }: { title: string, description: string }) => (
  <div className="text-center">
    <h3 className="font-headline text-xl font-semibold text-primary-foreground">{title}</h3>
    <p className="mt-2 text-muted-foreground">{description}</p>
  </div>
)

export default function CorporatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        
        {/* The Threshold (Hero Section) */}
        <section id="hero" className="relative h-screen flex items-center justify-center text-center overflow-hidden border-b border-border/40">
           <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background"></div>
            <div className="relative z-10 p-4">
                <div className="flex justify-center items-center mb-6">
                  <svg viewBox="0 0 100 100" className="w-24 h-24 text-accent" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 30H80" stroke="currentColor" strokeWidth="4"/>
                    <path d="M20 50H80" stroke="currentColor" strokeWidth="4"/>
                    <path d="M20 70H80" stroke="currentColor" strokeWidth="4"/>
                    <style>
                      {`
                        @keyframes pulse {
                          0%, 100% { opacity: 0.7; }
                          50% { opacity: 1; }
                        }
                        path {
                          animation: pulse 3s infinite ease-in-out;
                        }
                        path:nth-child(2) { animation-delay: 0.5s; }
                        path:nth-child(3) { animation-delay: 1s; }
                      `}
                    </style>
                  </svg>
                </div>
                <h1 className="font-display text-5xl md:text-7xl font-black tracking-tighter">AEVON INC.</h1>
                <p className="mt-4 text-xl md:text-2xl text-muted-foreground">Forging Sovereign Realities.</p>
                <p className="mt-2 max-w-2xl mx-auto text-md md:text-lg text-muted-foreground/80">An integrated ecosystem of autonomous software, symbiotic energy, and resilient infrastructure.</p>
                <div className="mt-8">
                <Button size="lg" variant="outline" asChild>
                    <a href="#doctrine">Explore the Doctrine</a>
                </Button>
                </div>
            </div>
        </section>

        {/* The Doctrine (The Manifesto) */}
        <Section id="doctrine">
          <SectionTitle>A War on Digital & Physical Dependency</SectionTitle>
          <SectionParagraph>
            The conventional narrative of business challenges—cash flow, marketing, time scarcity—is a thin veil for deeper emotional truths: the terror of financial ruin, the anxiety of obscurity, and the fear of losing control. We address the unspoken desires of the Sovereign Founder.
          </SectionParagraph>
          <div className="mt-16 grid md:grid-cols-3 gap-12">
            <TrinityPillar title="Autonomy" description="The visceral need for freedom and control over one's own destiny." />
            <TrinityPillar title="Mastery" description="The intrinsic satisfaction of perfecting one's craft and being recognized for unparalleled expertise." />
            <TrinityPillar title="Purpose" description="The drive to build something tangible and lasting that is an extension of one's own identity and values." />
          </div>
        </Section>

        {/* The Arsenal (Ventures & Divisions) */}
        <Section id="arsenal" className="bg-secondary">
          <SectionTitle>The Arsenal</SectionTitle>
           <Tabs defaultValue="os" className="mt-12 w-full">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-3 md:grid-cols-6">
              <TabsTrigger value="os">ΛΞVON OS</TabsTrigger>
              <TabsTrigger value="energy">AEVON ENERGY</TabsTrigger>
              <TabsTrigger value="infra">AEVON INFRA</TabsTrigger>
              <TabsTrigger value="cloutgoblin">CloutGoblin™</TabsTrigger>
              <TabsTrigger value="commandcauldron">Command & Cauldron™</TabsTrigger>
              <TabsTrigger value="docuhaul">DocuHaul</TabsTrigger>
            </TabsList>
            <TabsContent value="os" className="mt-8">
              <Card className="bg-transparent border-border/60">
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">The Agentic Arsenal: The Silence of True Automation.™</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                    A "Post-SaaS Artifact™" designed to obsolete the SaaS market. The B.E.E.P.™ serves as the command-line brain, and the Argentarius Array as the cabinet of hyper-competent AI agents.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button asChild>
                    <Link href="/">Enter the Digital Temple</Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="energy" className="mt-8">
              <Card className="bg-transparent border-border/60">
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">The Symbiotic Moat: Sovereignty Forged from Liability.</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                    Achieving energy independence by repurposing Alberta's orphan wells for geothermal power, supplemented by advanced agrivoltaics. Energy as a sovereign asset, not a cost.
                  </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>Explore the Geo-Nodes</Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="infra" className="mt-8">
              <Card className="bg-transparent border-border/60">
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">The Genesis Node: The Doctrine, Made Manifest.</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                    The "Sovereign Compound" in Sturgeon County is the living proof-of-concept. An integrated system of data, energy, and agri-tech that makes the entire vision tangible and bankable.
                  </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>View the Compound Blueprint</Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="cloutgoblin" className="mt-8">
              <Card className="bg-transparent border-border/60">
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">CloutGoblin™: The Marketing Engine</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                    An AI-powered marketing warlock to "summon infinite clout". A ritual chamber for automated domination with autonomous agents, multimodal content studio, and predictive intelligence.
                  </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>Enter the Ritual Chamber</Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="commandcauldron" className="mt-8">
              <Card className="bg-transparent border-border/60">
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">Command & Cauldron™: The Offensive Security Platform</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                    An AI-powered offensive security platform. A "digital grimoire" for "initiates of the Brotherhood of Codex" using specialist AI agents called "Familiars".
                  </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>Consult the Grimoire</Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="docuhaul" className="mt-8">
              <Card className="bg-transparent border-border/60">
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">DocuHaul: The First Full-Stack App</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                    An AI-powered vehicle documentation platform that automates the creation of documents like VIN labels and Bills of Sale using "Smart Docs" and a "Label Forge".
                  </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>Access the Forge</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </Section>
        
        {/* The Governance (The Vow) */}
        <Section id="governance">
          <SectionTitle>A System Bound by Purpose</SectionTitle>
          <SectionParagraph>The Steward-Ownership model is our Governance Moat™. It legally and philosophically protects the long-term mission and, by extension, our partners' capital.</SectionParagraph>
           <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-accent/50 bg-transparent text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4"><Users className="w-10 h-10 text-accent" /></div>
                  <CardTitle className="font-headline text-xl">Self-Governance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Control is locked with active stewards, not sold as personal property.</p>
                </CardContent>
              </Card>
              <Card className="border-accent/50 bg-transparent text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4"><TrendingUp className="w-10 h-10 text-accent" /></div>
                  <CardTitle className="font-headline text-xl">Purpose-Driven Profit</CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground">Profits are reinvested to serve the mission, not extracted by shareholders.</p>
                </CardContent>
              </Card>
              <Card className="border-accent/50 bg-transparent text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4"><ShieldCheck className="w-10 h-10 text-accent" /></div>
                  <CardTitle className="font-headline text-xl">The Asset-Lock</CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground">The company is legally protected from a speculative, extractive sale.</p>
                </CardContent>
              </Card>
            </div>
        </Section>
        
        {/* The Invitation (Call to Action) */}
        <Section id="invitation" className="bg-secondary">
          <SectionTitle>Invest in a Sovereign Future</SectionTitle>
          <SectionParagraph>
            An investment in AEVON INC. is a partnership in building a new, more resilient economic paradigm.
          </SectionParagraph>
          <div className="mt-12 text-center space-y-4">
              <Button size="lg" disabled>
                Request Secure Briefing
              </Button>
              <p className="text-sm text-muted-foreground">
                <Link href="/" className="underline hover:text-primary-foreground">
                  Or, join the waitlist for the ΛΞVON OS
                </Link>
              </p>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
