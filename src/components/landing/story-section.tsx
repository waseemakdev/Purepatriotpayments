import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function StorySection() {
  return (
    <section id="story" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="bg-primary text-primary-foreground border-none shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-3 items-center">
            <div className="md:col-span-1 relative h-80 md:h-[500px] w-full">
              <Image
                src="https://placehold.co/400x600.png"
                alt="Founder of Pure Patriot Payments"
                layout="fill"
                objectFit="cover"
                data-ai-hint="business founder portrait"
              />
            </div>
            <div className="md:col-span-2 p-8 md:p-16 space-y-6">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                Our Mission
              </h2>
              <blockquote className="text-lg text-primary-foreground/80 border-l-4 border-accent pl-4">
                "I built Pure Patriot Payments because I've seen how the payment processing system is rigged, against businesses, against honesty, against American values."
              </blockquote>
              <div className="flex items-center gap-4 pt-4">
                 <div className="relative h-16 w-16 rounded-full overflow-hidden">
                    <Image
                        src="https://placehold.co/100x100.png"
                        alt="Founder"
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint="portrait man"
                    />
                </div>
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
