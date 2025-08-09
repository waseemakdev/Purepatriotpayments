'use client';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useContactModal } from '@/context/contact-modal-context';

export default function ValuePropositionsSection() {
  const { setIsOpen } = useContactModal();
  const propositions = [
    {
      image: {
        src: 'https://images.unsplash.com/photo-1683313107043-283d0319a11e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Eliminate Processing Fees',
        'data-ai-hint': 'no fees'
      },
      title: 'Eliminate Processing Fees',
      description: 'Our innovative program passes on the cost of credit card processing, allowing you to keep 100% of your revenue. This could save your business thousands annually.',
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1430276084627-789fe55a6da0?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Fast, Same-Day Funding',
        'data-ai-hint': 'fast money'
      },
      title: 'Fast, Same-Day Funding',
      description: 'Why wait for your money? With Pure Patriot Payments, you get access to your funds on the same day, improving your cash flow and business agility.',
    },
    {
      image: {
        src: 'https://images.unsplash.com/photo-1540397532829-4b673cc67603?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        alt: 'Free Hardware, No Monthly Fees',
        'data-ai-hint': 'payment terminal'
      },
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
            <Card key={prop.title} className="bg-background shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
              <CardHeader className="p-0">
                 <div className="relative h-48 w-full">
                   <Image
                      src={prop.image.src}
                      alt={prop.image.alt}
                      layout="fill"
                      objectFit="cover"
                      data-ai-hint={prop.image['data-ai-hint']}
                    />
                 </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline text-lg text-primary mb-2">{prop.title}</CardTitle>
                <p className="text-muted-foreground">{prop.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <section id="cta" className="py-20 bg-card/50">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
          Join The Merchant Freedom Movement.
          <br />
          Switch to Honest System.
        </h2>
        <Button size="lg" className="mt-8 shadow-lg hover:shadow-xl transition-shadow group" onClick={() => setIsOpen(true)}>
          Apply in 60 Seconds!
          <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </section>
        {/* <div className="text-center mt-16">
            <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow group">
                Get Started Today
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
        </div> */}
      </div>
    </section>
  );
}
