
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { SidebarTrigger, useSidebar } from '../ui/sidebar';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a href={href} onClick={handleClick} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">
      {children}
    </a>
  );
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { isMobile } = useSidebar();
  
  const isCorporatePage = pathname === '/corporate';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'border-b border-border/40 bg-background/95 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
            {isMobile && <SidebarTrigger />}
            <Link href={isCorporatePage ? "#hero" : "/"} className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-primary-foreground">
                ΛΞVON
            </span>
            </Link>
        </div>
        
        {isCorporatePage ? (
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink href="#doctrine">Doctrine</NavLink>
            <NavLink href="#arsenal">Arsenal</NavLink>
            <NavLink href="#governance">Governance</NavLink>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#podcast">Podcast</NavLink>
            <NavLink href="#ai-agent">AI Agent</NavLink>
            <NavLink href="#governance">Governance</NavLink>
          </nav>
        )}
        <Button asChild>
          <Link href={isCorporatePage ? '#invitation' : '/corporate'}>
             {isCorporatePage ? 'Invest' : 'Corporate'}
          </Link>
        </Button>
      </div>
    </header>
  );
}
