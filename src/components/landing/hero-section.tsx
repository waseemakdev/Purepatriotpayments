import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
  const benefits = [
    'Free hardware and setup',
    'No upfront costs, no monthly fees',
    'Same day funds processing',
    'Full legal compliance',
    'Free signage, 24/7 U.S. support',
  ];

  return (
    <section id="hero" className="bg-background">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 items-center gap-12 pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="space-y-8">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Your payments. Your power.
            <br />
            Your freedom.
          </h1>
          
          <ul className="space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary bg-primary/10 rounded-full p-1" />
                <span className="text-lg text-foreground/80">{benefit}</span>
              </li>
            ))}
          </ul>

          <Button size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow group">
            I'm Interested <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        <div className="relative h-80 md:h-[400px] w-full">
            <Image
              src="https://placehold.co/600x400"
              alt="American flag with text 'Built for Merchants, Trusted by America'"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-2xl"
              data-ai-hint="american flag finance"
            />
             <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-xl">
                <div className="text-center text-white p-4">
                    <p className="text-3xl md:text-4xl font-bold tracking-wider">BUILT FOR MERCHANTS.</p>
                    <p className="text-3xl md:text-4xl font-bold tracking-wider mt-2">TRUSTED BY AMERICA.</p>
                </div>
            </div>
          </div>
      </div>
    </section>
  );
}
