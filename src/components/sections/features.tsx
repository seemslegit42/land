import { Bot, ShieldCheck, Repeat, GitBranch } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    icon: <Bot className="w-8 h-8 text-accent" />,
    title: 'Autonomous Agents',
    description: 'Reclaim Your Focus. Deploy autonomous agents to execute the mundane, liberating you to master your craft.',
  },
  {
    icon: <Repeat className="w-8 h-8 text-accent" />,
    title: 'The B.E.E.P.™: The End of the Interface',
    description: "It is not an interface; it is a direct conduit from intention to execution. It is the end of clicking, menus, and searching—a direct line to the will of the machine, making The Silence of True Automation™ manifest. The B.E.E.P.™ is the living, adapting brain of the OS. It observes, learns, and optimizes, constantly evolving to serve your will with greater precision and foresight.",
  },
  {
    icon: <GitBranch className="w-8 h-8 text-accent" />,
    title: 'Agent Actions™',
    description: 'Modular, composable actions that serve as the building blocks for sophisticated agent capabilities.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent" />,
    title: 'A System Bound by Vow.™',
    description: 'Our steward-ownership model is a legal and moral guarantee. The OS is locked to its purpose, forever immune to the extractive pressures of investors who do not share the mission.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 border-t border-border/40">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight">The Arsenal of Autonomy</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            ΛΞVON™ is more than an OS; it's a paradigm shift in how businesses operate and scale.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-transparent hover:bg-card/80 transition-colors border-card hover:border-accent">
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
