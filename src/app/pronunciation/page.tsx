
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { Button } from '@/components/ui/button';
import { Cpu, Flame, Building, Users, Play, Loader2, Volume2 } from 'lucide-react';
import React, { useState } from 'react';
import { generateTts, GenerateTtsOutput } from '@/ai/flows/generate-tts';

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

const GovernanceMoatIcon = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-primary" fill="none" xmlns="http://www.w3.org/2000/svg">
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

const PronunciationGuide = () => {
    const [audio, setAudio] = useState<{ [key: string]: GenerateTtsOutput & { loading: boolean, playing: boolean } }>({});

    const handlePronounce = async (text: string) => {
        setAudio(prev => ({ ...prev, [text]: { ...prev[text], loading: true } }));
        try {
            const result = await generateTts(text);
            const audioObj = new Audio(result.media);
            audioObj.onended = () => {
                setAudio(prev => ({ ...prev, [text]: { ...prev[text], playing: false } }));
            };
            setAudio(prev => ({ ...prev, [text]: { ...result, loading: false, playing: true } }));
            audioObj.play();
        } catch (error) {
            console.error("TTS generation failed", error);
            setAudio(prev => ({ ...prev, [text]: { ...prev[text], loading: false } }));
        }
    };
    
    const syllables = [
        { name: "Λ", pronunciation: "LAM-duh", text: "Lambda" },
        { name: "Ξ", pronunciation: "ZAI", text: "Xi" },
        { name: "VON", pronunciation: "VAWN", text: "Von" },
    ];

    return (
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            {syllables.map(({ name, pronunciation, text }) => (
                <div key={name} className="group cursor-pointer" onClick={() => handlePronounce(text)}>
                    <Card className="h-full border-transparent group-hover:border-accent transition-colors duration-300">
                        <CardContent className="p-6 flex flex-col items-center justify-center">
                            <h3 className="text-5xl font-bold text-primary transition-colors duration-300 group-hover:text-accent">{name}</h3>
                            <p className="mt-4 text-2xl font-semibold">{text}</p>
                            <p className="text-lg text-muted-foreground">{pronunciation}</p>
                            <div className="h-8 mt-4">
                                {audio[text]?.loading ? (
                                    <Loader2 className="w-6 h-6 animate-spin text-accent" />
                                ) : audio[text]?.playing ? (
                                    <Volume2 className="w-6 h-6 text-accent" />
                                ) : (
                                    <Play className="w-6 h-6 text-muted-foreground transition-opacity opacity-0 group-hover:opacity-100" />
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
    );
};

export default function PronunciationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <div className="overflow-hidden">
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
                <div className="mt-16 max-w-xs mx-auto">
                    <div className="aspect-square p-8">
                       <GovernanceMoatIcon />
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
        </div>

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

    