'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useContactModal } from '@/context/contact-modal-context';

export default function FreeHardwareSection() {
  const { setIsOpen } = useContactModal();
  return (
    <section id="free-hardware" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 items-center gap-12">
          <div className="relative h-80 md:h-[400px] w-full">
            <Image
              src="https://images.unsplash.com/photo-1746201175390-3e02c20b890b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Free payment hardware"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-2xl"
              data-ai-hint="payment terminal hardware"
            />
          </div>
          <div className="space-y-6 md:order-last">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Free Hardware & No Monthly Fees
            </h2>
            <p className="text-lg text-muted-foreground">
              Forget about expensive terminals or hidden monthly charges. PurePatriotPayments provides all merchants with state-of-the-art payment hardware at zero cost. Our commitment is to support your business with top-tier technology and transparent pricing, free from unnecessary fees or contracts. Get up and running fast with easy installation and 24/7 support, so you can focus on what matters most: serving your customers and growing your business.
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
