'use client';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Calendar, User } from 'lucide-react';
import Image from 'next/image';
import AnimatedSection from '@/components/animated-section';

export default function BlogPage() {
  const blogPosts = [
    {
      title: 'The Truth About Hidden Processing Fees',
      description: 'Discover the hidden costs in your monthly statements and how you can fight back against predatory practices.',
      author: 'Jane Doe',
      date: 'October 26, 2023',
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Analyzing financial statements',
      dataAiHint: 'finance analytics',
      href: '#'
    },
    {
      title: 'Surcharging vs. Cash Discount: Which is Right for You?',
      description: 'A deep dive into two of the most popular ways to eliminate processing fees and which model best suits your business.',
      author: 'John Smith',
      date: 'October 22, 2023',
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Cash and credit card side-by-side',
      dataAiHint: 'cash credit',
      href: '#'
    },
    {
      title: 'How Same-Day Funding Can Revolutionize Your Cash Flow',
      description: 'Tired of waiting for your money? Learn how instant access to your funds can transform your business operations.',
      author: 'Emily White',
      date: 'October 19, 2023',
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Fast money transfer illustration',
      dataAiHint: 'fast money',
      href: '#'
    },
     {
      title: 'Top 5 Features to Look For in a Payment Terminal',
      description: 'From NFC capabilities to robust security, we break down what you need in a modern payment processing hardware.',
      author: 'Michael Brown',
      date: 'October 15, 2023',
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'Modern payment terminal',
      dataAiHint: 'payment terminal',
      href: '#'
    },
    {
      title: 'The Merchant Bill of Rights: What You Deserve from Your Processor',
      description: 'We believe every merchant has the right to fair treatment, transparency, and support. See how your current provider stacks up.',
      author: 'Sarah Green',
      date: 'October 11, 2023',
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'A person holding a protest sign for merchant rights',
      dataAiHint: 'protest sign',
      href: '#'
    },
    {
      title: 'Navigating PCI Compliance: A Guide for Small Businesses',
      description: 'Compliance doesn\'t have to be complicated. Our simple guide helps you understand the essentials of PCI DSS.',
      author: 'David Black',
      date: 'October 07, 2023',
      imageUrl: 'https://placehold.co/600x400.png',
      imageAlt: 'A shield icon representing security',
      dataAiHint: 'security shield',
      href: '#'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background pt-20">
        <AnimatedSection>
          <section id="blog-hero" className="py-20 md:py-32 text-center bg-card/50">
            <div className="container mx-auto px-4 md:px-6">
              <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                The Patriot Ledger
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                Insights and analysis for American business owners who demand more from their payment processor.
              </p>
            </div>
          </section>
        </AnimatedSection>
        
        <AnimatedSection>
          <section id="blog-posts" className="py-20 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
              <div className="flex flex-col gap-12">
                {blogPosts.map((post) => (
                  <Card key={post.title} className="flex flex-col md:flex-row shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                    <a href={post.href} className="md:w-1/3 block">
                      <div className="relative h-56 md:h-full w-full">
                        <Image
                          src={post.imageUrl}
                          alt={post.imageAlt}
                          layout="fill"
                          objectFit="cover"
                          data-ai-hint={post.dataAiHint}
                        />
                      </div>
                    </a>
                    <div className="md:w-2/3 flex flex-col">
                      <CardHeader>
                        <a href={post.href} className="block">
                          <CardTitle className="font-headline text-2xl text-primary hover:underline">{post.title}</CardTitle>
                        </a>
                        <CardDescription className="pt-2">{post.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <div className="flex items-center text-sm text-muted-foreground gap-4">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>{post.date}</span>
                            </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                         <Button asChild variant="link" className="p-0 group">
                            <a href={post.href}>
                                Read More
                                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                         </Button>
                      </CardFooter>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

      </main>
      <Footer />
    </div>
  );
}
