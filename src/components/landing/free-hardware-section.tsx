import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function FreeHardwareSection() {
  return (
    <section id="free-hardware" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 items-center gap-12">
          <div className="relative h-80 md:h-[400px] w-full">
            <Image
              src="https://placehold.co/600x400.png"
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
            <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow group">
                Explore More
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
