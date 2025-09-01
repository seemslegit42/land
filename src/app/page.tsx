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

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <Podcast />
        <AgentPersona />
        <AgentActions />
        <Founder />
        <Stewardship />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
