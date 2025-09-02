
"use client";

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Terminal, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const actions = {
  marketing: {
    title: 'Draft broadcast to The Initiates',
    result: `Subject: Doctrine Update: The Nature of the Agentic Moat

Brothers and Sisters,

A clarification on the nature of our work is in order. We do not build walls of code. We cultivate an Intelligence Flywheel.

Every action you take within the OS is a turn of that wheel. Every process automated, every insight generated, refines the collective consciousness of the system.

This is not a product feature. It is a compounding, insurmountable advantage.

Stay vigilant.

-- The Architect`,
  },
  sales: {
    title: 'Analyze market data',
    result: `[
  { "sector": "Legacy SaaS", "sentiment": "Fatigued", "vulnerability": "High" },
  { "sector": "Cloud Infrastructure", "sentiment": "Entrenched", "vulnerability": "Medium" },
  { "sector": "Creator Economy", "sentiment": "Sovereign-Curious", "vulnerability": "High" },
  { "sector": "Deep Tech", "sentiment": "Aligned", "vulnerability": "Low" }
]

Summary: SaaS fatigue is the primary entry vector. The creator economy shows strong ideological alignment. Focus resources on dismantling the former and empowering the latter. We are projected to make 52 billion by using their own broken model against them.`,
  },
  schedule: {
    title: 'Schedule Secure Briefing',
    result: `Secure Briefing Scheduled!

Title: Project Chimera - Phase II Debrief
Attendees: initiate@aevon.os, [REDACTED]
Date: Friday, [Current Date + 3 days]
Time: 13:00 Zulu
Location: Encrypted Comms Channel 7

Invite sent. The key will be transmitted via separate channel.`,
  },
};

type ActionKey = keyof typeof actions;

export default function AgentActions() {
  const [selectedAction, setSelectedAction] = useState<ActionKey>('sales');
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState(actions.sales.result);
  
  const handleValueChange = (value: string) => {
    if(value in actions) {
        setSelectedAction(value as ActionKey);
        setOutput('');
    }
  }
  
  const handleGenerate = () => {
    setIsLoading(true);
    setOutput('');
    const resultText = actions[selectedAction].result;
    let i = 0;
    const interval = setInterval(() => {
        setOutput(resultText.substring(0, i));
        i++;
        if(i > resultText.length) {
            clearInterval(interval);
            setIsLoading(false);
        }
    }, 10);
  }

  return (
    <section id="agent-actions" className="py-20 sm:py-32 bg-secondary border-t border-border/40">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight">The Engine in Motion</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Witness the system's logic. This is not a simulation; it is a glimpse into the operational doctrine that powers the agentic swarm.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-1 space-y-4">
               <div>
                  <h3 className="font-headline text-lg font-semibold mb-2">1. Select an Action</h3>
                  <Select onValueChange={handleValueChange} defaultValue={selectedAction}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose an action..." />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(actions).map(([key, { title }]) => (
                        <SelectItem key={key} value={key}>
                          {title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
               </div>
                <div>
                    <h3 className="font-headline text-lg font-semibold mb-2">2. Execute</h3>
                    <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
                        {isLoading ? <Loader2 className="animate-spin" /> : "Command the Action"}
                    </Button>
                </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-headline text-lg font-semibold mb-2">Dispatch</h3>
              <div className="rounded-lg border bg-background/80 font-mono text-sm p-4 min-h-[18rem] overflow-auto backdrop-blur-sm">
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <Terminal className="w-4 h-4" />
                  <span>ACTION_OUTPUT</span>
                </div>
                <pre className="whitespace-pre-wrap text-foreground">
                  {output}
                  {isLoading && <span className="animate-ping">▋</span>}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
