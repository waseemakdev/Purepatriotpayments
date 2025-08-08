import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function StorySection() {
  return (
    <section id="story" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="bg-primary text-primary-foreground border-none shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="relative h-80 md:h-full w-full min-h-[300px]">
              <Image
                src="https://placehold.co/600/800"
                alt="Founder of Pure Patriot Payments"
                layout="fill"
                objectFit="cover"
                data-ai-hint="business founder portrait"
              />
            </div>
            <div className="p-8 md:p-12 space-y-6">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                A Message from Our Founder
              </h2>
              <blockquote className="text-lg text-primary-foreground/80 border-l-4 border-accent pl-4">
                "We started Pure Patriot Payments because American business owners deserve a partner who fights for them, not against them. We're here to put an end to predatory practices and put profits back where they belong: in your pocket."
              </blockquote>
              <div className="flex items-center gap-4 pt-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src="https://placehold.co/100x100" alt="Founder" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-lg">John Doe</p>
                  <p className="text-primary-foreground/70">Founder & CEO, Pure Patriot Payments</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
