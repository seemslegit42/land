

"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import { Button } from '@/components/ui/button';
import { generateTts } from '@/ai/flows/generate-tts';
import { useState } from 'react';
import { Volume2, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

type Syllable = 'Lambda' | 'Xi' | 'Von';

const Section = ({ id, className, children }: { id: string, className?: string, children: React.ReactNode }) => (
  <section id={id} className={`py-16 sm:py-24 ${className}`}>
    <div className="container max-w-4xl mx-auto">
      {children}
    </div>
  </section>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-center">{children}</h2>
);

const SectionParagraph = ({ children }: { children: React.ReactNode }) => (
    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto text-center">{children}</p>
);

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

export default function PronunciationPage() {
    const [audioUrls, setAudioUrls] = useState<Record<Syllable, string | null>>({ Lambda: null, Xi: null, Von: null });
    const [loadingSyllable, setLoadingSyllable] = useState<Syllable | null>(null);

    const handlePlayPronunciation = async (syllable: Syllable, text: string) => {
        if (loadingSyllable) return;

        if (audioUrls[syllable]) {
            new Audio(audioUrls[syllable]!).play();
            return;
        }

        setLoadingSyllable(syllable);
        try {
            const { media } = await generateTts(text);
            setAudioUrls(prev => ({ ...prev, [syllable]: media }));
            const audio = new Audio(media);
            audio.play();
        } catch (e) {
            console.error("Failed to generate TTS", e);
        } finally {
            setLoadingSyllable(null);
        }
    };

    const pronunciationData: { key: Syllable, symbol: string, title: string, phonetic: string, text: string }[] = [
      { key: 'Lambda', symbol: 'Λ', title: 'Lambda', phonetic: '"LAM-duh"', text: 'Lambda' },
      { key: 'Xi', symbol: 'Ξ', title: 'Xi', phonetic: '"ZAI"', text: 'Zai' },
      { key: 'Von', symbol: 'VON', title: 'Von', phonetic: '"VAWN"', text: 'Von' },
    ];


  return (
    <div className="flex flex-col min-h-screen bg-background/80 text-foreground">
      <Header />
      <main className="flex-grow">
          {/* Hero */}
         <section id="hero" className="relative text-center py-24 sm:py-32">
            <div className="relative z-10 p-4 container max-w-4xl mx-auto">
                <p className="text-sm font-bold text-accent uppercase tracking-widest">Hieroglyphs Decoded</p>
                <h1 className="font-display text-5xl md:text-7xl font-black tracking-tighter mt-4">Pronouncing ΛΞVON</h1>
                <p className="mt-6 max-w-2xl mx-auto text-xl md:text-2xl text-muted-foreground">The name is a declaration of intent. Say it with precision.</p>
            </div>
        </section>

        {/* Pronunciation Guide */}
        <Section id="pronunciation-guide">
            <SectionTitle>The Codex of Speech</SectionTitle>
            <SectionParagraph>Our name uses Greek letters to create a unique, futuristic identity. Here is the correct pronunciation.</SectionParagraph>
            <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
              {pronunciationData.map(({key, symbol, title, phonetic, text})=>(
                <Card 
                  key={key} 
                  onClick={() => handlePlayPronunciation(key, text)}
                  className="group cursor-pointer transition-all hover:bg-accent/10 hover:border-accent"
                >
                  <CardHeader>
                      <CardTitle className="font-display text-5xl text-accent transition-transform group-hover:scale-110">{symbol}</CardTitle>
                      <CardDescription className="font-headline text-2xl mt-2">{title}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-center gap-2">
                    <p className="text-lg text-muted-foreground">{phonetic}</p>
                    {loadingSyllable === key ? (
                       <Loader2 className="w-5 h-5 animate-spin"/>
                    ) : (
                       <Volume2 className="w-5 h-5 text-muted-foreground transition-all group-hover:text-accent group-hover:scale-110" />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-16 text-center">
                <p className="text-muted-foreground">Click any card to hear its pronunciation.</p>
            </div>
        </Section>
        
        <Separator className="bg-white/10" />

        {/* The Sigil */}
        <Section id="sigil">
            <SectionTitle>The Sigil: Deconstructing the ΛΞVON Logo</SectionTitle>
            <SectionParagraph>
                Our logo is not an arbitrary symbol; it is the visual codification of our entire manifesto. We chose the Greek letter Ξ (Xi) for its stark, architectural form—three powerful, horizontal bars that serve as a constant reminder of the three pillars upon which our philosophy is built.
            </SectionParagraph>
             <div className="mt-16 max-w-sm mx-auto">
                <div className="aspect-square">
                    <GovernanceMoatIcon />
                </div>
            </div>
            <div className="mt-16 space-y-12">
                <Card>
                    <CardHeader className="md:flex-row md:items-center gap-6">
                        <div className="md:w-1/4">
                            <h3 className="font-display text-accent text-3xl font-bold">The Top Bar:</h3>
                            <p className="font-headline text-2xl text-primary-foreground">The Function (Λ)</p>
                        </div>
                        <CardDescription className="md:w-3/4 text-lg">
                           This bar symbolizes pure computation and transformation. It represents the logical, mathematical foundation of our systems—the elegant, efficient function that executes with purpose and clarity. It is the initial spark of creation.
                        </CardDescription>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="md:flex-row md:items-center gap-6">
                         <div className="md:w-1/4">
                            <h3 className="font-display text-accent text-3xl font-bold">The Middle Bar:</h3>
                            <p className="font-headline text-2xl text-primary-foreground">The Unknown (Ξ)</p>
                        </div>
                        <CardDescription className="md:w-3/4 text-lg">
                           This central bar represents the letter itself—the unknown, the layered complexity, and the symmetry found within chaos. It is the core of the mystery we navigate, the complex problems we are built to solve, and the infinite potential that lies within the system.
                        </CardDescription>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="md:flex-row md:items-center gap-6">
                         <div className="md:w-1/4">
                            <h3 className="font-display text-accent text-3xl font-bold">The Bottom Bar:</h3>
                            <p className="font-headline text-2xl text-primary-foreground">The Machine (VON)</p>
                        </div>
                        <CardDescription className="md:w-3/4 text-lg">
                           This foundational bar grounds our philosophy in the real world. It represents the Von Neumann architecture, the bedrock of all modern computing. It is the machine, the tangible hardware and software that gives form and power to the abstract concepts of the upper bars.
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
             <div className="mt-16 text-center">
                 <Card className="max-w-3xl mx-auto">
                     <CardContent className="p-6">
                        <p className="text-primary-foreground font-semibold text-xl">When you see the Ξ logo, you are seeing the entire ΛΞVON doctrine compressed into a single, unholy sigil. It is a visual spell that invokes the lineage of computing itself, binding philosophy (Lambda), physics (Xi), and computer science (Von Neumann) into one indivisible symbol. It is, quite literally, "The Function, the Unknown, the Machine."</p>
                     </CardContent>
                 </Card>
             </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
