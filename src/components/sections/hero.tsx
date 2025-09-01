import { Button } from '@/components/ui/button';
import InteractiveCode from '@/components/sections/interactive-code';

export default function Hero() {
  return (
    <section id="hero" className="relative border-t border-border/40 overflow-hidden">
      <div className="container relative py-20 sm:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
                <h1 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter text-primary-foreground animate-fade-in-up">
                The Silence of True Automation.™
                </h1>
                <p className="mt-4 max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                An autonomous, self-optimizing, and steward-owned OS.
                </p>
                <div className="mt-8 flex justify-center lg:justify-start gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <Button size="lg" asChild>
                    <a href="#features">Unveil the Arsenal</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <a href="#contact">Begin the Invocation</a>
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
