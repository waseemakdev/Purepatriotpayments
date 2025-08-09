'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useContactModal } from '@/context/contact-modal-context';

export default function IndustriesSection() {
  const { setIsOpen } = useContactModal();
  const industries = [
    {
      image: {
          src: 'https://images.unsplash.com/photo-1612103198005-b238154f4590?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Ecommerce',
          'data-ai-hint': 'online shopping'
      },
      title: 'Ecommerce',
      tagline: 'Seamless online payments to scale your digital business.',
    },
    {
      image: {
          src: 'https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Restaurant',
          'data-ai-hint': 'restaurant interior'
      },
      title: 'Restaurant',
      tagline: 'Faster checkouts for happier customers and busier tables.',
    },
    {
      image: {
          src: 'https://plus.unsplash.com/premium_photo-1676998428425-9dc09b0b6246?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Automobile',
          'data-ai-hint': 'car repair'
      },
      title: 'Automobile',
      tagline: 'Flexible payment solutions for sales, service, and parts.',
    },
    {
      image: {
          src: 'https://plus.unsplash.com/premium_photo-1683121271931-669e09a55414?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Retail',
          'data-ai-hint': 'retail store'
      },
      title: 'Retail',
      tagline: 'Powering in-store and online sales with reliable terminals.',
    },
  ];

  return (
    <section id="industries" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide tailored payment solutions for a variety of industries.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry) => (
            <Card key={industry.title} className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group bg-background">
               <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                        <Image
                           src={industry.image.src}
                           alt={industry.image.alt}
                           layout="fill"
                           objectFit="cover"
                           data-ai-hint={industry.image['data-ai-hint']}
                        />
                    </div>
                    <div className="p-6">
                        <CardTitle className="font-headline text-2xl text-primary">{industry.title}</CardTitle>
                    </div>
                </CardHeader>
              <CardContent className="px-6 pb-8 pt-0">
                <p className="text-muted-foreground">{industry.tagline}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-16">
            <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow group" onClick={() => setIsOpen(true)}>
                Explore Our Solutions
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
        </div>
      </div>
    </section>
  );
}
