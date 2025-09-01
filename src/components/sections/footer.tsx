import { Github, Twitter, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold">ΛΞVON</p>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} AEVON Steward Foundation. All rights reserved.</p>
          <p className="text-sm text-muted-foreground mt-1">
            <Link href="/pronunciation" className="hover:text-primary-foreground transition-colors">
                Pronunciation Guide
            </Link>
          </p>
        </div>
        <div className="flex items-center gap-4">
            <Link href="#" aria-label="Twitter"><Twitter className="w-5 h-5 text-muted-foreground hover:text-primary-foreground transition-colors" /></Link>
            <Link href="#" aria-label="LinkedIn"><Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary-foreground transition-colors" /></Link>
            <Link href="#" aria-label="GitHub"><Github className="w-5 h-5 text-muted-foreground hover:text-primary-foreground transition-colors" /></Link>
        </div>
      </div>
    </footer>
  );
}
