
"use client";

import { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Terminal, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const actions = {
  marketing: {
    title: 'Draft a marketing email',
    result: `Subject: Introducing Nova - The Future of Productivity

Hi [Contact Name],

Are you tired of juggling multiple apps to get work done? We're excited to introduce Nova, the all-in-one platform that will revolutionize your workflow.

With Nova, you can...
[Feature 1], [Feature 2], [Feature 3]

Ready to supercharge your productivity?

Best,
The Nova Team`,
  },
  sales: {
    title: 'Analyze sales data',
    result: `[
  { "quarter": "Q1", "revenue": 1.3, "growth": "15%" },
  { "quarter": "Q2", "revenue": 1.9, "growth": "46%" },
  { "quarter": "Q3", "revenue": 2.5, "growth": "31%" },
  { "quarter": "Q4", "revenue": 4.1, "growth": "64%" }
]

Summary: Strong quarterly growth, Q4 performance exceeded forecast by 20%. Recommend increasing Q1 marketing spend.`,
  },
  schedule: {
    title: 'Schedule a meeting',
    result: `Meeting Scheduled!

Title: Project Sync with Acme Corp
Attendees: initiate@aevon.os, team@acme.com
Date: Friday, [Current Date + 3 days]
Time: 10:00 AM PST
Location: Google Meet

Invite sent.`,
  },
};

type ActionKey = keyof typeof actions;

export default function AgentActions() {
  const [selectedAction, setSelectedAction] = useState<ActionKey>('marketing');
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState('');
  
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
            See how ΛΞVON's modular actions can be combined to automate any business process. No LLM calls here, just a demonstration.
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
