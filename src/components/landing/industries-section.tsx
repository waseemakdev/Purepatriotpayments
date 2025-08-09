import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, Utensils, Car, Store } from 'lucide-react';

export default function IndustriesSection() {
  const industries = [
    {
      icon: <ShoppingCart className="h-10 w-10 text-primary" />,
      title: 'Ecommerce',
      tagline: 'Seamless online payments to scale your digital business.',
      dataAiHint: 'online shopping cart'
    },
    {
      icon: <Utensils className="h-10 w-10 text-primary" />,
      title: 'Restaurant',
      tagline: 'Faster checkouts for happier customers and busier tables.',
      dataAiHint: 'restaurant kitchen'
    },
    {
      icon: <Car className="h-10 w-10 text-primary" />,
      title: 'Automobile',
      tagline: 'Flexible payment solutions for sales, service, and parts.',
      dataAiHint: 'car dealership'
    },
    {
      icon: <Store className="h-10 w-10 text-primary" />,
      title: 'Retail',
      tagline: 'Powering in-store and online sales with reliable terminals.',
      dataAiHint: 'retail store interior'
    },
  ];

  return (
    <section id="industries" className="py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide tailored payment solutions for a variety of industries.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry) => (
            <Card key={industry.title} className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group bg-background">
               <CardHeader className="items-center pt-8">
                <div className="p-4 bg-accent/20 rounded-full mb-4 transition-colors duration-300 group-hover:bg-accent">
                  {industry.icon}
                </div>
                <CardTitle className="font-headline text-2xl text-primary">{industry.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-8">
                <p className="text-muted-foreground">{industry.tagline}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
