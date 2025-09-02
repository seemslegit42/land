
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Offset for sticky header
        behavior: 'smooth',
      });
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
  
  const isCorporatePage = pathname === '/corporate';
  const isMainPage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (isMainPage || isCorporatePage) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
  };
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
      }
  };

  const getLogoLink = () => {
      if(isMainPage) return '#hero';
      if(isCorporatePage) return '#hero';
      return '/';
  }


  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'border-b border-border/40 bg-background/95 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
            <Link href={getLogoLink()} onClick={handleLogoClick} className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-primary-foreground">
                ΛΞVON
            </span>
            </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          {isCorporatePage ? (
            <>
              <a href="#doctrine" onClick={(e) => handleNavClick(e, '#doctrine')} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">Doctrine</a>
              <a href="#arsenal" onClick={(e) => handleNavClick(e, '#arsenal')} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">Arsenal</a>
              <a href="#governance" onClick={(e) => handleNavClick(e, '#governance')} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">Governance</a>
            </>
          ) : (
            <>
              <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">Features</a>
              <a href="#podcast" onClick={(e) => handleNavClick(e, '#podcast')} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">Podcast</a>
              <a href="#ai-agent" onClick={(e) => handleNavClick(e, '#ai-agent')} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">AI Agent</a>
            </>
          )}
        </nav>
        
        <Button asChild>
          <a href={isCorporatePage ? '#invitation' : '/corporate'} onClick={(e) => { if(isCorporatePage) { handleNavClick(e, '#invitation') }}}>
             {isCorporatePage ? 'Invest' : 'Corporate'}
          </a>
        </Button>
      </div>
    </header>
  );
}
