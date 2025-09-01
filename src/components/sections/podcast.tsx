import { Card, CardContent } from '@/components/ui/card';
import { PlayCircle, Mic } from 'lucide-react';
import Image from 'next/image';

const episodes = [
  {
    title: 'Episode 03: The Myth of General Intelligence',
    platform: 'Spotify',
    imageUrl: 'https://picsum.photos/600/400',
    dataAiHint: 'abstract tech',
    url: '#',
  },
  {
    title: 'Episode 02: Steward Ownership & The Governance Moat™',
    platform: 'YouTube',
    imageUrl: 'https://picsum.photos/600/400',
    dataAiHint: 'abstract data',
    url: '#',
  },
  {
    title: 'Episode 01: The Post-Labor Economy is Coming',
    platform: 'Spotify',
    imageUrl: 'https://picsum.photos/600/400',
    dataAiHint: 'futuristic city',
    url: '#',
  },
];

export default function Podcast() {
  return (
    <section id="podcast" className="py-20 sm:py-32 bg-secondary border-t border-border/40">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight">The Doctrine, Broadcasted.</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
           Tune in to the war council. Dispatches from the front lines against the SaaS industrial complex.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {episodes.map((episode) => (
            <a href={episode.url} key={episode.title} target="_blank" rel="noopener noreferrer" className="block group">
              <Card className="overflow-hidden h-full transition-all bg-transparent border-[hsl(var(--vitreous-white)/0.3)] group-hover:border-accent group-hover:scale-[1.02]">
                <CardContent className="p-0">
                  <div className="relative aspect-video">
                    <Image
                      src={episode.imageUrl}
                      alt={episode.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={episode.dataAiHint}
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <PlayCircle className="w-16 h-16 text-white/70 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline font-bold text-lg">{episode.title}</h3>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <Mic className="w-4 h-4" />
                      <span>Listen on {episode.platform}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
