import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function StorySection() {
  return (
    <section id="story" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Our Mission: Empowering Business Growth
            </h2>
            <p className="text-lg text-muted-foreground">
              Pure Patriot Payments was founded by a team of industry veterans who saw firsthand how traditional payment processing fees were stifling small and medium-sized businesses. We knew there had to be a better way.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mission is simple: to provide transparent, fair, and powerful payment solutions that help businesses keep more of their hard-earned money. We believe that by eliminating unnecessary fees, we can fuel innovation and empower entrepreneurs to achieve their dreams.
            </p>
            <Button size="lg" variant="outline">
              Meet the Team
            </Button>
          </div>
          <div className="relative h-80 md:h-full w-full">
            <Image
              src="https://placehold.co/600x400"
              alt="Pure Patriot Payments team in a meeting"
              layout="fill"
              objectFit="cover"
              className="rounded-xl shadow-2xl"
              data-ai-hint="business team"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
