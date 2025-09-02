
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { Button } from '@/components/ui/button';
import { Cpu, Flame, Building, Users } from 'lucide-react';
import React from 'react';

const Section = ({ id, className, children }: { id: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`py-16 sm:py-24 ${className}`}>
    <div className="container max-w-4xl mx-auto">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">{children}</h2>
);

const SectionParagraph = ({ children }: { children: React.ReactNode }) => (
    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto text-center">{children}</p>
);

const PronunciationGuide = () => {
    // This component is being kept simple for now.
    // In the future, we can add audio playback on click.
    return (
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div>
                <h3 className="text-5xl font-bold text-primary">Λ</h3>
                <p className="mt-4 text-2xl font-semibold">Lambda</p>
                <p className="text-lg text-muted-foreground">"LAM-duh"</p>
            </div>
            <div>
                <h3 className="text-5xl font-bold text-primary">Ξ</h3>
                <p className="mt-4 text-2xl font-semibold">Xi</p>
                <p className="text-lg text-muted-foreground">"ZAI"</p>
            </div>
            <div>
                <h3 className="text-5xl font-bold text-primary">VON</h3>
                <p className="mt-4 text-2xl font-semibold">Von</p>
                <p className="text-lg text-muted-foreground">"VAWN"</p>
            </div>
        </div>
    );
}

export default function PronunciationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        {/* Pronunciation Guide */}
        <Section id="pronunciation-guide">
            <SectionTitle>The Codex of Speech</SectionTitle>
            <SectionParagraph>Our name uses Greek letters to create a unique, futuristic identity. Here is the correct pronunciation.</SectionParagraph>
            <PronunciationGuide />
        </Section>
        
        {/* The Sigil */}
        <Section id="sigil" className="border-t border-border/40">
            <SectionTitle>The Sigil: Deconstructing the ΛΞVON Logo</SectionTitle>
            <SectionParagraph>
                Our logo is not an arbitrary symbol; it is the visual codification of our entire manifesto. We chose the Greek letter Ξ (Xi) for its stark, architectural form—three powerful, horizontal bars that serve as a constant reminder of the three pillars upon which our philosophy is built.
            </SectionParagraph>
            <div className="mt-16 max-w-sm mx-auto">
                <div className="aspect-square p-8">
                    <Users className="w-full h-full text-primary" />
                </div>
            </div>
            <div className="mt-16 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>The Top Bar: The Function (Λ)</CardTitle>
                        <CardDescription className="text-lg pt-2">
                           This bar symbolizes pure computation and transformation. It represents the logical, mathematical foundation of our systems—the elegant, efficient function that executes with purpose and clarity. It is the initial spark of creation.
                        </CardDescription>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>The Middle Bar: The Unknown (Ξ)</CardTitle>
                        <CardDescription className="text-lg pt-2">
                           This central bar represents the letter itself—the unknown, the layered complexity, and the symmetry found within chaos. It is the core of the mystery we navigate, the complex problems we are built to solve, and the infinite potential that lies within the system.
                        </dCardDescription>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>The Bottom Bar: The Machine (VON)</CardTitle>
                        <CardDescription className="text-lg pt-2">
                           This foundational bar grounds our philosophy in the real world. It represents the Von Neumann architecture, the bedrock of all modern computing. It is the machine, the tangible hardware and software that gives form and power to the abstract concepts of the upper bars.
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
             <div className="mt-16 text-center">
                 <Card className="bg-primary/10 border-primary/40 max-w-3xl mx-auto">
                     <CardContent className="p-6">
                        <p className="text-primary-foreground font-semibold text-xl">When you see the Ξ logo, you are seeing the entire ΛΞVON doctrine compressed into a single, unholy sigil. It is a visual spell that invokes the lineage of computing itself, binding philosophy (Lambda), physics (Xi), and computer science (Von Neumann) into one indivisible symbol. It is, quite literally, "The Function, the Unknown, the Machine."</p>
                     </CardContent>
                 </Card>
             </div>
        </Section>

        <Section id="stewardship" className="border-t border-border/40">
            <SectionTitle>The Human Element: A Stewardship, Not a Team</SectionTitle>
             <SectionParagraph>
                The Autonomous Enterprise is not without human guidance. But it eschews the bloated hierarchies of the past for a new model.
            </SectionParagraph>
             <div className="mt-16 max-w-2xl mx-auto">
                <Card>
                    <CardHeader>
                        <div className="flex justify-center mb-4"><Users className="w-12 h-12 text-accent"/></div>
                        <CardTitle className="text-center">The Hyper-Lean Stewardship</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg text-center text-muted-foreground">
                            A small, elite cadre of multidisciplinary experts whose primary function is not execution but orchestration. They are responsible for high-level goal setting, defining the operational and ethical boundaries for the AI systems, and managing the strategic exceptions that exceed the agents' complexity threshold.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
