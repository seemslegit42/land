import Image from 'next/image';

export default function Founder() {
  return (
    <section id="vision" className="py-20 sm:py-32 border-t border-border/40">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square md:aspect-auto md:h-full max-w-md mx-auto">
             <Image
                src="https://picsum.photos/600/600"
                alt="B. Marlow"
                width={600}
                height={600}
                className="rounded-lg object-cover w-full h-full shadow-lg"
                data-ai-hint="man portrait"
            />
          </div>
          <div>
            <h2 className="font-headline text-4xl font-bold tracking-tight">The Architect</h2>
            <h3 className="font-headline text-2xl text-muted-foreground mt-2">B. Marlow, Founder & Chief Architect</h3>
            <div className="mt-6 space-y-4 text-foreground/80">
              <p>
                "ΛΞVON™ stems from a single conviction: technology must serve sovereignty, not subjugate it. We are not building better tools. We are forging a new primitive for a world that has lost its faith in the old ones."
              </p>
              <p>
                "My work on ΛΞVON™ stems from a core belief that autonomous systems should serve a purpose beyond profit, structured to benefit all stakeholders in a fair and transparent ecosystem. The vision for ΛΞVON™ is not merely to create a more efficient operating system, but to build a new economic and governance primitive—one where intelligent systems are stewards of their own purpose, enabling a future of unprecedented creativity and shared prosperity."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
