import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section id="hero" className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 iridescent-aurora z-0" />
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10 z-10" />
      <div className="container relative z-20">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-primary-foreground animate-fade-in-up">
          ΛΞVON OS
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          The Sentient Operating System for a New Era of Business. Autonomous, Self-Optimizing, and Steward-Owned.
        </p>
        <div className="mt-8 flex justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button size="lg" asChild>
            <a href="#features">Explore Features</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">Join Waitlist</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
