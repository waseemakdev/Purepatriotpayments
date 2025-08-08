import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Landmark, Zap, Terminal } from 'lucide-react';

export default function ValuePropositionsSection() {
  const propositions = [
    {
      icon: <Landmark className="h-8 w-8 text-primary" />,
      title: 'Eliminate Processing Fees',
      description: 'Our innovative program passes on the cost of credit card processing, allowing you to keep 100% of your revenue. This could save your business thousands annually.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Fast, Same-Day Funding',
      description: 'Why wait for your money? With Pure Patriot Payments, you get access to your funds on the same day, improving your cash flow and business agility.',
    },
    {
      icon: <Terminal className="h-8 w-8 text-primary" />,
      title: 'Free Hardware, No Monthly Fees',
      description: 'We provide state-of-the-art, free processing terminals. Say goodbye to lease payments and monthly service charges for good.',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Empowering Merchants with Transparent Payment Solutions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            PurePatriotPayments brings a groundbreaking initiative designed to eliminate unnecessary fees, hidden charges, and misleading practices from the world of credit card processing. Led by E.j. Ridings, former CEO of Trump Mortgage, our mission is to put merchants back in control of their revenue. With PurePatriotPayments, merchants can leverage surcharging, cash discount, and dual pricing features to shift credit card processing costs to the consumer while enjoying free hardware, zero monthly fees, same-day funding, and full legal compliance. Experience a new era of payment processing that prioritizes transparency, savings, and merchant empowerment.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {propositions.map((prop) => (
            <Card key={prop.title} className="bg-background shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                <div className="p-3 bg-accent/20 rounded-lg">
                    {prop.icon}
                </div>
                <CardTitle className="font-headline text-lg text-primary">{prop.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{prop.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
