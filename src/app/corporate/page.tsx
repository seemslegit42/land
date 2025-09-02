
"use client";

import React from 'react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, Users, TrendingUp, Cpu, Flame, Building } from 'lucide-react';
import Link from 'next/link';

const Section = ({ id, className, children }: { id: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`py-20 sm:py-32 ${className}`}>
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
    <h3 className="font-headline text-xl font-semibold">{title}</h3>
    <p className="mt-2 text-muted-foreground">{description}</p>
  </div>
);

const GovernanceMoatIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-accent" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>
          {`
            @keyframes pulse {
              0%, 100% { opacity: 0.7; }
              50% { opacity: 1; }
            }
            .pulse-path {
              animation: pulse 3s infinite ease-in-out;
            }
            .pulse-path:nth-child(2) { animation-delay: 0.5s; }
            .pulse-path:nth-child(3) { animation-delay: 1s; }
          `}
        </style>
        <path className="pulse-path" d="M20 30H80" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
        <path className="pulse-path" d="M20 50H80" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
        <path className="pulse-path" d="M20 70H80" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
    </svg>
);


export default function CorporatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background/80 text-foreground">
      <Header />
      <main className="flex-grow">
        
        {/* The Threshold (Hero Section) */}
        <section id="hero" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"></div>
            <div className="relative z-10 p-4">
                <div className="flex justify-center items-center mb-6 w-24 h-24 mx-auto">
                  <GovernanceMoatIcon />
                </div>
                <h1 className="font-display text-5xl md:text-7xl font-black tracking-tighter">ΛΞVON</h1>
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
          <SectionTitle>Addressing the Owner's Paradox</SectionTitle>
          <SectionParagraph>
            The conventional narrative of business challenges—cash flow, marketing, time scarcity—is a thin veil for deeper emotional truths. We engineer solutions for the core psychological drivers of the Sovereign Founder.
          </SectionParagraph>
          <div className="mt-16 grid md:grid-cols-3 gap-12">
            <TrinityPillar title="Autonomy" description="The visceral need for freedom and control over one's own destiny, free from extractive systems." />
            <TrinityPillar title="Mastery" description="The intrinsic satisfaction of perfecting one's craft, enabled by tools that eliminate cognitive friction." />
            <TrinityPillar title="Purpose" description="The drive to build something tangible and lasting that is an extension of one's own identity and values." />
          </div>
        </Section>

        {/* The Arsenal (Ventures & Divisions) */}
        <Section id="arsenal">
          <SectionTitle>The Arsenal of a New Economy</SectionTitle>
           <Tabs defaultValue="os" className="mt-12 w-full">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-3 md:grid-cols-3">
              <TabsTrigger value="os"><Cpu className="mr-2"/>ΛΞVON OS</TabsTrigger>
              <TabsTrigger value="energy"><Flame className="mr-2"/>AEVON ENERGY</TabsTrigger>
              <TabsTrigger value="infra"><Building className="mr-2"/>AEVON INFRASTRUCTURE</TabsTrigger>
            </TabsList>
            <TabsContent value="os" className="mt-8">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="font-headline">The Agentic OS: A Post-SaaS Artifact</CardTitle>
                  <CardDescription className="max-w-2xl mx-auto">
                     A sovereign digital operations platform engineered to obsolete the fragmented SaaS market by delivering "The Silence of True Automation."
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
              <Card>
                 <CardHeader className="text-center">
                    <CardTitle className="font-headline">The Symbiotic Moat: Sovereignty from Liability</CardTitle>
                    <CardDescription className="max-w-2xl mx-auto">
                        Transforming provincial liabilities into strategic assets by repurposing orphan wells for geothermal power, creating energy independence.
                    </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>Explore Geo-Nodes</Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="infra" className="mt-8">
              <Card>
                <CardHeader className="text-center">
                    <CardTitle className="font-headline">The Genesis Node: Doctrine Made Manifest</CardTitle>
                    <CardDescription className="max-w-2xl mx-auto">
                        The "Sovereign Compound" is our primary marketing asset—a living proof-of-concept integrating data, energy, and agri-tech into a tangible, bankable system.
                    </CardDescription>
                </CardHeader>
                 <CardContent className="text-center">
                  <Button variant="outline" disabled>View Compound Blueprint</Button>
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
              <Card className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4"><Users className="w-10 h-10 text-accent" /></div>
                  <CardTitle className="font-headline text-xl">Self-Governance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Control is locked with active stewards, not sold as personal property.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4"><TrendingUp className="w-10 h-10 text-accent" /></div>
                  <CardTitle className="font-headline text-xl">Purpose-Driven Profit</CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground">Profits are reinvested to serve the mission, not extracted by shareholders.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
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
        <Section id="invitation">
          <SectionTitle>Invest in a Sovereign Future</SectionTitle>
          <SectionParagraph>
            An investment in ΛΞVON is a partnership in building a new, more resilient economic paradigm. We are seeking strategic partners for our initial funding rounds.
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

    