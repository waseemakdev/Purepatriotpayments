import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { UserPlus, TrendingUp, Sparkles } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      icon: <UserPlus className="h-10 w-10 text-accent" />,
      title: '1. Quick Sign Up',
      description: 'Create your account in minutes with our streamlined, hassle-free registration process.',
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-accent" />,
      title: '2. Start Saving',
      description: 'Implement our system and immediately eliminate up to 100% of your credit card processing fees.',
    },
    {
      icon: <Sparkles className="h-10 w-10 text-accent" />,
      title: '3. Grow Your Business',
      description: 'Reinvest your savings back into your business for marketing, inventory, or expansion.',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            From Signup to Savings in 3 Easy Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our process is designed for simplicity and speed, getting you on the path to significant savings without delay.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center border-t-4 border-accent shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="items-center">
                <div className="p-4 bg-accent/10 rounded-full mb-4">
                    {step.icon}
                </div>
                <CardTitle className="font-headline text-xl text-primary">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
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
