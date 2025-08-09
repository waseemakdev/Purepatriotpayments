import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function StorySection() {
  return (
    <section id="story" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="bg-primary text-primary-foreground border-none shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-5 items-center">
            <div className="relative h-80 md:h-[500px] w-full md:col-span-2">
              <Image
                src="/EJ profile.jpg"
                alt="Founder of Pure Patriot Payments"
                layout="fill"
                objectFit="cover"
                objectPosition="center"
                data-ai-hint="business founder portrait"
              />
            </div>
            <div className="p-8 md:p-16 space-y-6 md:col-span-3">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                Our Mission
              </h2>
              <blockquote className="text-lg text-primary-foreground/80 border-l-4 border-accent pl-4">
                "I built Pure Patriot Payments because I've seen how the payment processing system is rigged, against businesses, against honesty, against American values."
              </blockquote>
              <div className="flex items-center gap-4 pt-4">
                 <Avatar className="h-20 w-20">
                    <AvatarImage src="/EJ circle avatar.jpg" alt="E.J. Ridings" />
                    <AvatarFallback>ER</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-lg">E.J. Ridings</p>
                  <p className="text-primary-foreground/70">Entrepreneur. American Patriot. Freedom-driven innovator. A veteran of Wall Street, Main Street, and the front lines of fintech reform. Former chairman and CEO Trump Mordgage.</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
