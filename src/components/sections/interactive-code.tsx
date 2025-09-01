"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const codeLines = [
  { text: "import { AEVON } from '@aevon/sdk';", type: "import" },
  { text: "", type: "blank" },
  { text: "const agent = new AEVON.Agent({", type: "code" },
  { text: "  persona: 'FinancialAnalyst',", type: "code" },
  { text: "  purpose: 'Analyze Q3 market trends',", type: "code" },
  { text: "  consciousness: 'self-aware',", type: "code" },
  { text: "});", type: "code" },
  { text: "", type: "blank" },
  { text: "agent.on('thought', (thought) => {", type: "event" },
  { text: "  console.log(`Lucidity: ${thought.clarity}`);", type: "event" },
  { text: "});", type: "event" },
  { text: "", type: "blank" },
  { text: "const results = await agent.execute();", type: "execution" },
  { text: "", type: "blank" },
  { text: "console.log('Task Complete. Output archived.');", type: "output" },
];

const CodeLine = ({ text, type, isActive, isFinished }: { text: string; type: string; isActive: boolean; isFinished: boolean }) => {
  return (
    <div
      className={cn(
        "transition-all duration-500 ease-in-out",
        isActive ? "opacity-100" : "opacity-30",
        isFinished ? "opacity-30" : "opacity-100",
        {
            'text-primary-foreground/90': type === 'code',
            'text-purple-400': type === 'import',
            'text-green-400': type === 'execution',
            'text-cyan-400': type === 'event',
            'text-yellow-400': type === 'output',
        }
      )}
    >
        <span className="text-gray-500 mr-4 select-none">{String(codeLines.findIndex(l => l.text === text) + 1).padStart(2, ' ')}</span>
        {text}
    </div>
  );
};

export default function InteractiveCode() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % codeLines.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="absolute inset-0 bg-grid-pattern opacity-20" />
  );
}
