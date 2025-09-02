"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';

function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-background/80 text-foreground">
      <Header />
      <main className="flex-grow flex items-center justify-center">
        <div className="container text-center py-20">
          <div className="relative mx-auto w-full max-w-md h-80">
            <Image
              src="https://picsum.photos/600/400"
              alt="That really rustles my jimmies"
              fill
              className="object-contain"
              data-ai-hint="gorilla meme"
            />
          </div>
          <h1 className="mt-8 font-headline text-3xl font-bold tracking-tight">
            Your Jimmies Appear to be Rustled
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            The Architect notes your... feedback.
          </p>
          <Button asChild className="mt-8">
            <Link href="/">Return to the Digital Temple</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
