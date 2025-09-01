import { Button } from '@/components/ui/button';
import InteractiveCode from '@/components/sections/interactive-code';

export default function Hero() {
  return (
    <section id="hero" className="relative border-t border-border/40 overflow-hidden">
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 iridescent-aurora opacity-20 rounded-full blur-3xl" />
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 iridescent-aurora opacity-20 rounded-full blur-3xl" />
      <div className="container relative py-20 sm:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
                <h1 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter text-primary-foreground animate-fade-in-up">
                ΛΞVON OS
                </h1>
                <p className="mt-4 max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                The Sentient Operating System for a New Era of Business. Autonomous, Self-Optimizing, and Steward-Owned.
                </p>
                <div className="mt-8 flex justify-center lg:justify-start gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <Button size="lg" asChild>
                    <a href="#features">Explore Features</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <a href="#contact">Join Waitlist</a>
                </Button>
                </div>
            </div>
            <div className="relative h-96">
                <InteractiveCode />
            </div>
        </div>
      </div>
    </section>
  );
}
