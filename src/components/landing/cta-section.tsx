'use client';
import { Button } from '@/components/ui/button';
import { useContactModal } from '@/context/contact-modal-context';
import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
  const { setIsOpen } = useContactModal();
  return (
    <section id="cta" className="py-20 bg-card/50">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
          Join The Merchant Freedom Movement.
          <br />
          Switch to Honest System.
        </h2>
        <Button size="lg" className="mt-8 shadow-lg hover:shadow-xl transition-shadow group" onClick={() => setIsOpen(true)}>
          Apply in 60 Seconds!
          <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </section>
  );
}
