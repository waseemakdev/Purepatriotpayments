import { notFound } from 'next/navigation';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { blogPosts } from '../posts';
import Image from 'next/image';
import { Calendar, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import AnimatedSection from '@/components/animated-section';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background pt-20">
        <article>
          <AnimatedSection>
            <header className="relative py-24 md:py-40 bg-card/50">
                <div className="absolute inset-0">
                    <Image
                    src={post.imageUrl}
                    alt={post.imageAlt}
                    layout="fill"
                    objectFit="cover"
                    className="opacity-20 blur-md"
                    data-ai-hint={post.dataAiHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                </div>
              <div className="relative container mx-auto px-4 md:px-6 text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary max-w-4xl mx-auto">
                  {post.title}
                </h1>
                 <div className="flex items-center justify-center text-sm text-muted-foreground gap-6 mt-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                </div>
              </div>
            </header>
          </AnimatedSection>
          
          <AnimatedSection>
            <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
              <div className="max-w-3xl mx-auto">
                <Card className="p-8 md:p-12 shadow-lg prose prose-lg prose-p:text-muted-foreground prose-h3:text-primary">
                    <div dangerouslySetInnerHTML={{ __html: post.content }} />
                </Card>
              </div>
            </div>
          </AnimatedSection>
        </article>
      </main>
      <Footer />
    </div>
  );
}
