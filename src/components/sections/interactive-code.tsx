"use client";

import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Terminal } from 'lucide-react';

const codeLines = [
  { text: "import { ΛΞVON } from '@lexvon/sdk';", type: "import" },
  { text: "", type: "blank" },
  { text: "const agent = new ΛΞVON.Agent({", type: "code" },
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

const CodeLine = ({ text, type, isActive }: { text: string; type: string; isActive: boolean; }) => {
  const lineIndex = codeLines.findIndex(l => l.text === text && l.type === type);
  
  return (
    <div
      className={cn(
        "transition-opacity duration-500 ease-in-out",
        isActive ? "opacity-100" : "opacity-30",
        {
            'text-primary-foreground/90': type === 'code',
            'text-purple-400': type === 'import',
            'text-green-400': type === 'execution',
            'text-cyan-400': type === 'event',
            'text-yellow-400': type === 'output',
        }
      )}
    >
        <span className="text-gray-500 mr-4 select-none">{String(lineIndex + 1).padStart(2, ' ')}</span>
        {text}
    </div>
  );
};

export default function InteractiveCode() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
            setActiveIndex(0);
            const interval = setInterval(() => {
              setActiveIndex((prevIndex) => {
                  const nextIndex = prevIndex + 1;
                  if (nextIndex >= codeLines.length) {
                      clearInterval(interval);
                      return prevIndex;
                  }
                  return nextIndex;
              });
          }, 2000);

          return () => clearInterval(interval);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);
  
  return (
    <div ref={containerRef} className="rounded-lg border border-[hsl(var(--vitreous-white)/0.3)] bg-[hsl(var(--vitreous-white)/0.1)] backdrop-blur-xl shadow-[0_8px_32px_0_hsl(var(--obsidian-black)/0.1)] w-full h-full font-mono text-sm">
        <div className="flex items-center gap-2 p-3 border-b border-[hsl(var(--vitreous-white)/0.3)]">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <div className="ml-auto text-muted-foreground/50 text-xs">/usr/bin/lexvon</div>
        </div>
        <div className="p-4">
        {codeLines.map((line, index) => (
          <CodeLine
            key={index}
            text={line.text}
            type={line.type}
            isActive={index === activeIndex}
          />
        ))}
        </div>
    </div>
  );
}
