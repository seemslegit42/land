"use client";

import { useEffect, useState } from 'react';
import Header from '@/components/sections/header';
import Hero from '@/components/sections/hero';
import Features from '@/components/sections/features';
import Podcast from '@/components/sections/podcast';
import AgentPersona from '@/components/sections/agent-persona';
import AgentActions from '@/components/sections/agent-actions';
import Founder from '@/components/sections/founder';
import Stewardship from '@/components/sections/stewardship';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import { generateTts } from '@/ai/flows/generate-tts';

export default function Home() {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  useEffect(() => {
    const getAudio = async () => {
      try {
        const response = await generateTts("Lam-Duh-Zai-Vawn");
        setAudioUrl(response.media);
      } catch (error) {
        console.error("Failed to generate TTS:", error);
      }
    };
    getAudio();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <AgentActions />
        <AgentPersona />
        <Podcast />
        <Founder />
        <Stewardship />
        <Contact />
      </main>
      <Footer />
      {audioUrl && <audio src={audioUrl} autoPlay />}
    </div>
  );
}
