import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default function ProcessSection() {
  const steps = [
    {
      image: {
        src: 'https://placehold.co/600x400.png',
        alt: 'Apply Online',
        'data-ai-hint': 'online application'
      },
      title: 'Step 1: Apply Online',
      description: 'Fill the 60-second interest form - no credit check, no obligation.',
    },
    {
      image: {
        src: 'https://placehold.co/600x400.png',
        alt: 'Talk to a Patriot',
        'data-ai-hint': 'customer support'
      },
      title: 'Step 2: Talk to a Patriot',
      description: 'A PurePatriotPayments advisor will explain the process and answer your questions.',
    },
    {
      image: {
        src: 'https://placehold.co/600x400.png',
        alt: 'Get Free Hardware',
        'data-ai-hint': 'payment terminal'
      },
      title: 'Step 3: Get Free Hardware',
      description: 'We ship the hardware and signage, 100% free. No setup fees. Fully compliant.',
    },
    {
      image: {
        src: 'https://placehold.co/600x400.png',
        alt: 'Start Saving Instantly',
        'data-ai-hint': 'money savings'
      },
      title: 'Step 4: Start Saving Instantly',
      description: 'You keep 100% of your revenue. Enjoy same day processing and 24/7 Support.',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            From Signup to Savings in 4 Easy Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our process is designed for simplicity and speed, getting you on the path to significant savings without delay.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center border-t-4 border-accent shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
              <CardHeader className="items-center p-0">
                 <div className="relative h-48 w-full">
                    <Image
                        src={step.image.src}
                        alt={step.image.alt}
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint={step.image['data-ai-hint']}
                    />
                </div>
                <div className="p-6">
                  <CardTitle className="font-headline text-xl text-primary">{step.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <CardDescription className="text-base">
                  {step.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
