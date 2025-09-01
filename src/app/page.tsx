
"use client";

import React from 'react';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Hero from '@/components/sections/hero';
import Features from '@/components/sections/features';
import Podcast from '@/components/sections/podcast';
import AgentActions from '@/components/sections/agent-actions';
import AgentPersona from '@/components/sections/agent-persona';
import Founder from '@/components/sections/founder';
import Stewardship from '@/components/sections/stewardship';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
      <div className="flex flex-col min-h-screen bg-background/80 text-foreground">
          <Header />
          <main className="flex-grow">
            <Hero />
            <Features />
            <AgentActions />
            <Podcast />
            <AgentPersona />
            <Founder />
            <Stewardship />
            <Contact />
          </main>
          <Footer />
      </div>
  );
}
