import { Button } from '@/components/ui/button';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: '#', name: 'Facebook' },
    { icon: <Instagram className="h-5 w-5" />, href: '#', name: 'Instagram' },
    { icon: <Twitter className="h-5 w-5" />, href: '#', name: 'Twitter' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#', name: 'LinkedIn' },
  ];

  const companyLinks = [
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services' },
      { name: 'About Us', href: '/about' },
      { name: 'Blog', href: '/blog' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1 space-y-4">
               <a href="#" className="flex items-center gap-2">
                  <Image src="/Purepatriotpayment logo.png" alt="TruLeap Payments Logo" width={180} height={50} className="brightness-0 invert"/>
                </a>
                 <div className="flex items-center gap-2">
                    {socialLinks.map((social) => (
                    <Button key={social.name} variant="ghost" size="icon" asChild className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10">
                        <a href={social.href} aria-label={social.name}>
                        {social.icon}
                        </a>
                    </Button>
                    ))}
                </div>
            </div>
            <div className="col-span-1 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-semibold text-primary-foreground mb-4">Company</h4>
                    <ul className="space-y-2">
                        {companyLinks.map((link) => (
                             <li key={link.name}><a href={link.href} className="text-primary-foreground/70 hover:text-primary-foreground">{link.name}</a></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-primary-foreground mb-4">Legal</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Privacy Policy</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Terms of Service</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Security</a></li>
                    </ul>
                </div>
            </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-primary-foreground/70">
            &copy; {new Date().getFullYear()} Pure Patriot Payments, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
