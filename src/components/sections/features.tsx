import { Bot, ShieldCheck, Repeat, GitBranch } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    icon: <Bot className="w-8 h-8 text-accent" />,
    title: 'Autonomous Agents',
    description: 'Deploy intelligent agents that operate independently, executing complex tasks and workflows 24/7.',
  },
  {
    icon: <Repeat className="w-8 h-8 text-accent" />,
    title: 'Self-Optimizing Systems',
    description: 'AEVON continuously learns and adapts, improving efficiency and performance without human intervention.',
  },
  {
    icon: <GitBranch className="w-8 h-8 text-accent" />,
    title: 'Agent Actions™',
    description: 'Modular, composable actions that serve as the building blocks for sophisticated agent capabilities.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent" />,
    title: 'Steward-Owned Governance',
    description: 'A revolutionary ownership model ensuring the OS serves its purpose, not just profit motives.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 border-t border-border/40">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight">The Future of Autonomy</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            ΛΞVON is more than an OS; it's a paradigm shift in how businesses operate and scale.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-transparent hover:bg-[hsl(var(--vitreous-white)/0.2)] transition-colors border-[hsl(var(--vitreous-white)/0.3)] hover:border-accent">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
                <CardDescription className="mt-2">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
