
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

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
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const targetId = href.substring(1);
      
      if (href === '/corporate') {
          window.location.href = href;
          return;
      }
      
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80, // Adjusted for header height
            behavior: 'smooth'
        });
      } else if (href === '#hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
  };

  const getLogoLink = () => {
      if(isMainPage || isCorporatePage) return '#hero';
      return '/';
  }

  const navLinks = isCorporatePage ? [
    { href: "#doctrine", label: "Doctrine" },
    { href: "#arsenal", label: "Arsenal" },
    { href: "#governance", label: "Governance" },
  ] : [
    { href: "#features", label: "Features" },
    { href: "#podcast", label: "Podcast" },
    { href: "#ai-agent", label: "AI Agent" },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'border-b border-border/40 bg-background/95 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
            <Link href={getLogoLink()} onClick={(e) => handleNavClick(e, getLogoLink())} className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-primary-foreground">
                ΛΞVON
            </span>
            </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary-foreground">{link.label}</a>
          ))}
        </nav>
        
        <Button asChild>
          <Link href={isCorporatePage ? '#invitation' : '/corporate'} onClick={(e) => { if(isCorporatePage) { handleNavClick(e, '#invitation') } else { e.currentTarget.blur() }}}>
             {isCorporatePage ? 'Invest' : 'Corporate'}
          </Link>
        </Button>
      </div>
    </header>
  );
}
