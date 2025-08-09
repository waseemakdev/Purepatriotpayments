'use client';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useContactModal } from '@/context/contact-modal-context';

export default function HeroSection() {
  const { setIsOpen } = useContactModal();
  const benefits = [
    'Free hardware and setup',
    'No upfront costs, no monthly fees',
    'Same day funds processing',
    'Full legal compliance',
    'Free signage, 24/7 U.S. support',
  ];

  return (
    <section id="hero" className="relative bg-background text-white">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1556741568-055d848f8bfd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Abstract background"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="abstract background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/70" />
      </div>
      <div className="relative container mx-auto px-4 md:px-6 pt-32 pb-10 md:pt-48 md:pb-16">
        <div className="grid md:grid-cols-2 items-center gap-12">
            <div className="space-y-8">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground">
                Your Payments.Your Power.
                Your Freedom.
            </h1>
            
            <ul className="space-y-3">
                {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-accent bg-accent/20 rounded-full p-1" />
                    <span className="text-lg text-primary-foreground/80">{benefit}</span>
                </li>
                ))}
            </ul>

            <Button size="lg" variant="secondary" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow group" onClick={() => setIsOpen(true)}>
                I'm Interested <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            </div>
            <div className="relative h-80 md:h-[400px] w-full">
                <Image
                src="https://images.unsplash.com/photo-1556741568-055d848f8bfd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Built for merchants, trusted by America"
                layout="fill"
                objectFit="cover"
                className="rounded-xl shadow-2xl"
                data-ai-hint="payment terminal hero"
                />
            </div>
        </div>
        <div className="text-center mt-16">
            <p className="text-xl md:text-2xl font-bold text-primary-foreground/70">
                Shield U.S. merchants from hidden profit killers.
            </p>
        </div>
      </div>
    </section>
  );
}
