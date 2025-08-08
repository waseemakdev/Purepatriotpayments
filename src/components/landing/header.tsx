'use client';

import { Button } from '@/components/ui/button';
import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Blog', href: '#' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-8 w-8 text-primary"
          >
            <path d="M3.494 9.359c.772-1.214 2.13-2.004 3.693-2.004h1.455A4.502 4.502 0 0113.5 2.5a4.502 4.502 0 014.858 4.855v1.454c0 1.564.79 2.922 2.004 3.693l.001.002.002.001a2.25 2.25 0 01-1.186 4.113h-.001L19.18 21.5a2.25 2.25 0 01-2.122 1.5H7.016a2.25 2.25 0 01-2.122-1.498l-.001-.002-1.401-5.18a2.25 2.25 0 01-1.186-4.113l.001-.001.002-.002zM10.5 12a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zm6 0a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
          </svg>
          <span className="text-xl font-bold text-primary font-headline">
            Pure Patriot Payments
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Button variant="ghost" key={item.name} asChild>
              <a href={item.href} className="text-foreground/80 hover:text-foreground transition-colors font-medium">
                {item.name}
              </a>
            </Button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Globe className="h-5 w-5" />
            <span className="sr-only">Language/Region</span>
          </Button>
          <Button>Get Started</Button>
        </div>

        <div className="md:hidden">
           <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(true)}>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-4 border-b">
                   <a href="#" className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-8 w-8 text-primary"
                    >
                      <path d="M3.494 9.359c.772-1.214 2.13-2.004 3.693-2.004h1.455A4.502 4.502 0 0113.5 2.5a4.502 4.502 0 014.858 4.855v1.454c0 1.564.79 2.922 2.004 3.693l.001.002.002.001a2.25 2.25 0 01-1.186 4.113h-.001L19.18 21.5a2.25 2.25 0 01-2.122 1.5H7.016a2.25 2.25 0 01-2.122-1.498l-.001-.002-1.401-5.18a2.25 2.25 0 01-1.186-4.113l.001-.001.002-.002zM10.5 12a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zm6 0a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
                    </svg>
                     <span className="text-xl font-bold text-primary font-headline">
                       Pure Patriot Payments
                    </span>
                  </a>
                  <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex-1 flex flex-col items-start gap-4 p-4">
                  {navItems.map((item) => (
                    <Button variant="ghost" key={item.name} asChild className="w-full justify-start text-lg">
                      <a href={item.href} onClick={() => setIsMenuOpen(false)}>
                        {item.name}
                      </a>
                    </Button>
                  ))}
                </nav>
                 <div className="p-4 border-t space-y-4">
                  <Button variant="outline" className="w-full">
                    <Globe className="h-5 w-5 mr-2" />
                    Language/Region
                  </Button>
                  <Button className="w-full">Get Started</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
