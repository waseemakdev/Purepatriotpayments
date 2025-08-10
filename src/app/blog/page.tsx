'use client';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Calendar, User } from 'lucide-react';
import Image from 'next/image';
import AnimatedSection from '@/components/animated-section';
import { blogPosts } from './posts';
import Link from 'next/link';

export default function BlogPage() {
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                  <Card key={post.title} className="flex flex-col shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                    <Link href={`/blog/${post.slug}`} className="block">
                      <div className="relative h-56 w-full">
                        <Image
                          src={post.imageUrl}
                          alt={post.imageAlt}
                          layout="fill"
                          objectFit="cover"
                          data-ai-hint={post.dataAiHint}
                        />
                      </div>
                    </Link>
                    <div className="flex flex-col flex-grow">
                      <CardHeader>
                        <Link href={`/blog/${post.slug}`} className="block">
                          <CardTitle className="font-headline text-xl text-primary hover:underline">{post.title}</CardTitle>
                        </Link>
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
                            <Link href={`/blog/${post.slug}`}>
                                Read More
                                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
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
