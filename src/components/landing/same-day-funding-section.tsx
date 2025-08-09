'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useContactModal } from '@/context/contact-modal-context';

export default function SameDayFundingSection() {
  const { setIsOpen } = useContactModal();
  return (
    <section id="same-day-funding" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 items-center gap-12">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Fast, Reliable Same Day Funding
            </h2>
            <p className="text-lg text-muted-foreground">
              With PurePatriotPayments, merchants never have to worry about cash flow delays. Our platform ensures that your funds are deposited into your account the very same day. This rapid turnaround allows you to manage operations and grow your business without financial bottlenecks. No more waiting days to get paid.
            </p>
            <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow group" onClick={() => setIsOpen(true)}>
                Explore More
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          <div className="relative h-80 md:h-[400px] w-full">
            <Image
              src="https://plus.unsplash.com/premium_photo-1682089640765-6b64ca490b6b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Fast, Reliable Same Day Funding"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-2xl"
              data-ai-hint="fast money transfer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
