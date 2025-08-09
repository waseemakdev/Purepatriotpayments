'use client';

import { Button } from '@/components/ui/button';
import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from 'next/image';
import { useContactModal } from '@/context/contact-modal-context';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setIsOpen } = useContactModal();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Blog', href: '/blog' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <Image src="/Purepatriotpayment logo.png" alt="TruLeap Payments Logo" width={150} height={40} />
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="text-foreground/80 hover:text-foreground transition-colors font-medium text-sm px-4 py-2">
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Globe className="h-5 w-5" />
            <span className="sr-only">Language/Region</span>
          </Button>
          <Button onClick={() => setIsOpen(true)}>Get Started</Button>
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
                   <a href="/" className="flex items-center gap-2">
                     <Image src="/high-resolutio-logo.jpg" alt="TruLeap Payments Logo" width={150} height={40} />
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
                  <Button className="w-full" onClick={() => { setIsOpen(true); setIsMenuOpen(false); }}>Get Started</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
