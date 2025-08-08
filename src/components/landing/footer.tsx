import { Button } from '@/components/ui/button';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: '#', name: 'Facebook' },
    { icon: <Instagram className="h-5 w-5" />, href: '#', name: 'Instagram' },
    { icon: <Twitter className="h-5 w-5" />, href: '#', name: 'Twitter' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#', name: 'LinkedIn' },
  ];

  const footerLinks = [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1 space-y-4">
               <a href="#" className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-8 w-8 text-primary-foreground"
                  >
                    <path d="M3.494 9.359c.772-1.214 2.13-2.004 3.693-2.004h1.455A4.502 4.502 0 0113.5 2.5a4.502 4.502 0 014.858 4.855v1.454c0 1.564.79 2.922 2.004 3.693l.001.002.002.001a2.25 2.25 0 01-1.186 4.113h-.001L19.18 21.5a2.25 2.25 0 01-2.122 1.5H7.016a2.25 2.25 0 01-2.122-1.498l-.001-.002-1.401-5.18a2.25 2.25 0 01-1.186-4.113l.001-.001.002-.002zM10.5 12a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zm6 0a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
                  </svg>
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
                    <h4 className="font-semibold text-primary-foreground mb-4">Products</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">LTE</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">SMB</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Enterprise</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Pricing</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-primary-foreground mb-4">Company</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">About Us</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Careers</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Press</a></li>
                        <li><a href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Contact</a></li>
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
           <div className="flex items-center gap-4 mt-4 sm:mt-0">
                {footerLinks.map((link) => (
                    <a key={link.name} href={link.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground">
                        {link.name}
                    </a>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
