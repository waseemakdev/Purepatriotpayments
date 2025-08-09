
'use client';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ArrowRight, ShieldCheck, Zap, Terminal, Feather, Shield, Users } from 'lucide-react';
import Image from 'next/image';
import StorySection from '@/components/landing/story-section';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useContactModal } from '@/context/contact-modal-context';

const AnimatedSection = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.1,
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div
            ref={ref}
            className={cn(
                'transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
                className
            )}
        >
            {children}
        </div>
    );
};


export default function ServicesPage() {
  const { setIsOpen } = useContactModal();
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

  const benefits = [
    {
      image: {
          src: 'https://placehold.co/600x400.png',
          alt: 'Fee Elimination',
          'data-ai-hint': 'secure payment'
      },
      title: 'Fee Elimination',
      description: 'Legally pass credit card processing costs to customers using compliant models.',
    },
    {
      image: {
          src: 'https://placehold.co/600x400.png',
          alt: 'Rapid Funding',
          'data-ai-hint': 'fast money'
      },
      title: 'Rapid Funding',
      description: 'Receive your money same day. No more cash flow gaps.',
    },
    {
      image: {
          src: 'https://placehold.co/600x400.png',
          alt: 'Free Hardware',
          'data-ai-hint': 'payment terminal'
      },
      title: 'Free Hardware',
      description: 'Get enterprise-grade terminals shipped free plug-and-play setup. 24/7 support.',
    },
  ];

  const values = [
    {
      image: {
          src: 'https://placehold.co/600x400.png',
          alt: 'Freedom',
          'data-ai-hint': 'financial freedom'
      },
      title: 'Freedom',
      description: 'Your revenue, your rules. No fees, no limits.',
    },
    {
      image: {
          src: 'https://placehold.co/600x400.png',
          alt: 'Integrity',
          'data-ai-hint': 'trust integrity'
      },
      title: 'Integrity',
      description: 'Profit protection with ironclad compliance.',
    },
    {
      image: {
          src: 'https://placehold.co/600x400.png',
          alt: 'Community',
          'data-ai-hint': 'local business'
      },
      title: 'Community',
      description: 'Lifting local business. Your growth is our mission.',
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background pt-20">
        <AnimatedSection>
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
        </AnimatedSection>

        <AnimatedSection>
            <section className="py-10">
                 <div className="container mx-auto px-4 md:px-6">
                    <Card className="shadow-2xl overflow-hidden">
                        <div className="relative h-96 w-full">
                            <Image 
                                src="https://placehold.co/1200x400.png"
                                alt="Zero-fee processing solution"
                                layout="fill"
                                objectFit="cover"
                                data-ai-hint="payment freedom"
                            />
                        </div>
                    </Card>
                 </div>
            </section>
        </AnimatedSection>

        <AnimatedSection>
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
                        {services.map((service, index) => (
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
                                <Button className="w-full mt-auto group" onClick={() => setIsOpen(true)}>
                                        Learn More
                                        <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </AnimatedSection>

        <AnimatedSection>
            <section id="benefits" className="py-20 md:py-24 bg-card/50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {benefits.map((benefit) => (
                            <div key={benefit.title} className="flex flex-col items-center">
                                <div className="relative h-40 w-full mb-4 rounded-lg overflow-hidden">
                                    <Image
                                        src={benefit.image.src}
                                        alt={benefit.image.alt}
                                        layout="fill"
                                        objectFit="cover"
                                        data-ai-hint={benefit.image['data-ai-hint']}
                                    />
                                </div>
                                <h3 className="font-headline text-2xl font-bold text-primary">{benefit.title}</h3>
                                <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </AnimatedSection>
        <AnimatedSection>
          <StorySection />
        </AnimatedSection>
        <AnimatedSection>
            <section id="values" className="py-20 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                            Our Values
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value) => (
                            <Card key={value.title} className="text-center border-t-4 border-accent shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                                <CardHeader className="items-center p-0">
                                    <div className="relative h-48 w-full">
                                        <Image
                                          src={value.image.src}
                                          alt={value.image.alt}
                                          layout='fill'
                                          objectFit='cover'
                                          data-ai-hint={value.image['data-ai-hint']}
                                        />
                                    </div>
                                    <div className="p-6">
                                      <CardTitle className="font-headline text-2xl text-primary">{value.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-6 pt-0">
                                    <p className="text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </AnimatedSection>
        <AnimatedSection>
            <section id="cta-services" className="py-20 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <Card className="bg-primary text-primary-foreground text-center shadow-2xl">
                        <CardContent className="p-12 md:p-16">
                            <h2 className="font-headline text-3xl md:text-4xl font-bold">
                                Become Part of the Merchant Freedom Movement
                            </h2>
                            <p className="mt-4 text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto">
                                Join 1,200+ US Businesses Taking Back Their Profits.
                            </p>
                            <p className="mt-6 max-w-3xl mx-auto text-primary-foreground/70">
                            We're fighting for fair fees, transparent pricing, and merchant empowerment coast to coast.
                            </p>
                            <Button variant="secondary" size="lg" className="mt-8 group" onClick={() => setIsOpen(true)}>
                                Get in Touch
                                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}
