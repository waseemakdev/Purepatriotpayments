

'use client';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ArrowRight, ShieldCheck, Zap, Terminal, Feather, Shield, Users, DollarSign, Clock, HardDrive, BookUser } from 'lucide-react';
import Image from 'next/image';
import StorySection from '@/components/landing/story-section';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useContactModal } from '@/context/contact-modal-context';
import ComparisonSection from '@/components/landing/comparison-section';
import ReviewsSection from '@/components/landing/reviews-section';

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
      icon: <DollarSign className="h-8 w-8 text-primary" />,
      title: 'Fee Elimination Solutions',
      description: 'PurePatriotPayments empowers US merchants to completely eliminate credit card processing fees through innovative surcharging, cash discount, and dual pricing solutions.',
      features: [
        'Surcharging - Add fee to credit card transactions',
        'Cash Discount - Discount for cash payments',
        'Dual Pricing - Show both cash and card prices',
      ],
      image: {
        src: 'https://plus.unsplash.com/premium_photo-1661757505824-69b1816836bd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Fee Elimination Solutions',
        'data-ai-hint': 'zero fees'
      }
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: 'Same-Day Funding',
      description: 'With PurePatriotPayments, merchants never have to worry about cash flow delays. Our platform ensures that your funds are deposited into your account the very same day.',
      features: [],
       image: {
        src: 'https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Same-Day Funding',
        'data-ai-hint': 'fast money'
      }
    },
    {
      icon: <HardDrive className="h-8 w-8 text-primary" />,
      title: 'Free Hardware & Equipment',
      description: 'PurePatriotPayments provides all merchants with state-of-the-art payment hardware at zero cost.',
      features: [],
       image: {
        src: 'https://images.unsplash.com/photo-1715635845732-b52d2f408a40?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Free Hardware & Equipment',
        'data-ai-hint': 'payment terminal'
      }
    },
    {
      icon: <BookUser className="h-8 w-8 text-primary" />,
      title: 'Compliance & Legal Support',
      description: 'Our system is fully compliant with US regulations, so you can make the switch with confidence and peace of mind.',
      features: [],
       image: {
        src: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Compliance & Legal Support',
        'data-ai-hint': 'legal compliance'
      }
    },
  ];

  const benefits = [
    {
      image: {
          src: 'https://images.unsplash.com/photo-1556741533-974f8e62a92d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Fee Elimination',
          'data-ai-hint': 'secure payment'
      },
      title: 'Fee Elimination',
      description: 'Legally pass credit card processing costs to customers using compliant models.',
    },
    {
      image: {
          src: 'https://images.unsplash.com/photo-1630673265211-8f8aca42fd5e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Rapid Funding',
          'data-ai-hint': 'fast money'
      },
      title: 'Rapid Funding',
      description: 'Receive your money same day. No more cash flow gaps.',
    },
    {
      image: {
          src: 'https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=773&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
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
          src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Freedom',
          'data-ai-hint': 'financial freedom'
      },
      title: 'Freedom',
      description: 'Your revenue, your rules. No fees, no limits.',
    },
    {
      image: {
          src: 'https://plus.unsplash.com/premium_photo-1664304196771-39931e52e2b8?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          alt: 'Integrity',
          'data-ai-hint': 'trust integrity'
      },
      title: 'Integrity',
      description: 'Profit protection with ironclad compliance.',
    },
    {
      image: {
          src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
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
            <section id="services-hero" className="py-20 md:py-32 bg-card/50">
                <div className="container mx-auto px-4 md:px-6">
                  <div className="grid md:grid-cols-2 items-center gap-12">
                    <div className="space-y-6 text-center md:text-left">
                        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                            Solutions That Power Your Independence
                        </h1>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                            Discover how our suite of services can eliminate fees, accelerate your cash flow, and provide the freedom to grow your business on your terms.
                        </p>
                    </div>
                     <div className="relative h-80 md:h-96 w-full">
                        <Image
                            src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Business owner using payment terminal"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-xl shadow-2xl"
                            data-ai-hint="business payment solution"
                        />
                    </div>
                  </div>
                </div>
            </section>
        </AnimatedSection>

        <AnimatedSection>
          <ComparisonSection />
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                             <Card key={service.title} className="flex flex-col shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                                <CardHeader className="p-0">
                                    <div className="relative h-56 w-full">
                                      <Image
                                        src={service.image.src}
                                        alt={service.image.alt}
                                        layout="fill"
                                        objectFit="cover"
                                        data-ai-hint={service.image['data-ai-hint']}
                                      />
                                    </div>
                                    <div className="p-6">
                                      <div className="flex items-center gap-4">
                                          <div className="bg-accent/10 p-3 rounded-full">
                                              {service.icon}
                                          </div>
                                          <CardTitle className="font-headline text-2xl text-primary">{service.title}</CardTitle>
                                      </div>
                                      <CardDescription className="pt-2">{service.description}</CardDescription>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow flex flex-col justify-between p-6 pt-0">
                                <ul className="space-y-3 mb-6">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3 ml-4">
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
        <ReviewsSection />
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
