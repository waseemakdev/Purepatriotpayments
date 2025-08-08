import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function ServicesPage() {
  const services = [
    {
      title: 'Surcharging Program',
      description: 'Eliminate up to 100% of your credit card processing fees by passing the cost to the customer.',
      features: [
        'Fully compliant with all regulations',
        'Automated fee calculation',
        'Clear customer communication',
      ],
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Surcharging Program',
      dataAiHint: 'payment surcharge'
    },
    {
      title: 'Cash Discount Program',
      description: 'Reward customers for paying with cash and reduce your processing costs.',
      features: [
        'Incentivizes cash payments',
        'Reduces credit card usage',
        'Simple to implement',
      ],
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Cash Discount Program',
      dataAiHint: 'cash discount'
    },
    {
      title: 'Dual Pricing',
      description: 'Display both cash and credit prices to give customers a clear choice.',
      features: [
        'Complete transparency for customers',
        'Encourages cash transactions',
        'Works with all major credit cards',
      ],
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Dual Pricing',
      dataAiHint: 'dual pricing'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background pt-20">
        <section id="services-hero" className="py-20 md:py-32 text-center bg-card/50">
            <div className="container mx-auto px-4 md:px-6">
                <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                    Stop Paying Credit Card Processing Fees
                </h1>
                <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                    Finally keep 100% of your revenue with America's only true zero-fee processing solution
                </p>
            </div>
        </section>

        <section id="services-list" className="py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                 <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                        Our Services
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        We offer a range of solutions to help you eliminate processing fees and take control of your revenue.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <Card key={service.title} className="flex flex-col shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                            <div className="relative h-56 w-full">
                                <Image
                                    src={service.imageUrl}
                                    alt={service.imageAlt}
                                    layout="fill"
                                    objectFit="cover"
                                    data-ai-hint={service.dataAiHint}
                                />
                            </div>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl text-primary">{service.title}</CardTitle>
                                <CardDescription>{service.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex flex-col justify-between">
                               <ul className="space-y-3 mb-6">
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                            <span className="text-foreground/80">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                               <Button className="w-full mt-auto group">
                                    Learn More
                                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
