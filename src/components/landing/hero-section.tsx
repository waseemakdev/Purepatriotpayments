import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

export default function HeroSection() {
  const benefits = [
    'Zero Processing Fees',
    'Same-Day Funding',
    'Free Hardware',
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32">
       <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent/10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="container mx-auto px-4 md:px-6 text-center">
        <Badge
          variant="outline"
          className="mb-4 py-1 px-3 border-accent/50 text-accent font-medium bg-accent/10"
        >
          Next-Generation Payments
        </Badge>
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-primary">
          Simplified Payments,
          <br />
          <span className="text-accent">Amplified Savings.</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          TruLeap offers a revolutionary approach to payment processing,
          empowering businesses to eliminate credit card fees and accelerate
          growth.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button size="lg" className="w-full sm:w-auto shadow-lg hover:shadow-xl transition-shadow">
            Get Started for Free
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto">
            Learn More
          </Button>
        </div>

        <div className="mt-12">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted-foreground">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
