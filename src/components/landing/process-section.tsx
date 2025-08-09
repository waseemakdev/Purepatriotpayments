import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { FileText, MessageSquare, HardDrive, Zap } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      icon: <FileText className="h-12 w-12 text-primary" />,
      title: 'Step 1: Apply Online',
      description: 'Fill the 60-second interest form - no credit check, no obligation.',
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-primary" />,
      title: 'Step 2: Talk to a Patriot',
      description: 'A PurePatriotPayments advisor will explain the process and answer your questions.',
    },
    {
      icon: <HardDrive className="h-12 w-12 text-primary" />,
      title: 'Step 3: Get Free Hardware',
      description: 'We ship the hardware and signage, 100% free. No setup fees. Fully compliant.',
    },
    {
      icon: <Zap className="h-12 w-12 text-primary" />,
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
              <CardHeader className="items-center p-6">
                 <div className="bg-accent/10 p-4 rounded-full mb-4">
                    {step.icon}
                </div>
                <CardTitle className="font-headline text-xl text-primary">{step.title}</CardTitle>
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
