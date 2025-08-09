'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useContactModal } from '@/context/contact-modal-context';

export default function EliminateFeesSection() {
  const { setIsOpen } = useContactModal();
  return (
    <section id="eliminate-fees" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 items-center gap-12">
           <div className="relative h-80 md:h-[400px] w-full">
            <Image
              src="https://images.unsplash.com/photo-1683313107043-283d0319a11e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Eliminate credit card processing fees"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-2xl"
              data-ai-hint="payment processing savings"
            />
          </div>
          <div className="space-y-6">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Eliminate Credit Card Processing Fees
            </h2>
            <p className="text-lg text-muted-foreground">
              PurePatriotPayments empowers US merchants to completely eliminate credit card processing fees through innovative surcharging, cash discount, and dual pricing solutions. This approach levels the playing field for small and large businesses alike, ensuring you keep more of your hard-earned revenue. Our system is fully compliant with US regulations, so you can make the switch with confidence and peace of mind.
            </p>
            <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow group" onClick={() => setIsOpen(true)}>
                Explore More
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
