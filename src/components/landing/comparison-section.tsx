import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Check, X } from 'lucide-react';

export default function ComparisonSection() {
    const comparisonData = [
    { feature: 'Monthly Fees', traditional: '$50–$150', patriot: '$0' },
    { feature: 'Equipment Lease', traditional: 'Often $500–$1,000', patriot: '100% Free Hardware' },
    { feature: 'Hidden Fees', traditional: 'Buried in statements', patriot: 'Zero Hidden Fees' },
    { feature: 'Long Contracts', traditional: '2–3 years + auto-renewal', patriot: 'No Contracts, Cancel Anytime' },
    { feature: 'Generic Support', traditional: 'Offshore call centers', patriot: 'Live U.S. Based Advisors' },
    { feature: 'You Pay Swipe Fees', traditional: '2%–4% on every sale', patriot: 'You Keep 100% of Your Revenue' },
    { feature: 'No Legal Guidance', traditional: "You're on your own", patriot: 'Fully Compliant Setup + Free Signage' },
  ];

  const PositiveCell = ({ text }: { text: string }) => (
    <div className="flex justify-center items-center gap-2 text-primary">
      <Check className="h-5 w-5 text-green-500" />
      <span>{text}</span>
    </div>
  );
  
  const NegativeCell = ({ text }: { text: string }) => (
    <div className="flex justify-center items-center gap-2 text-muted-foreground">
       <X className="h-5 w-5 text-red-500" />
      <span className="line-through">{text}</span>
    </div>
  );

  return (
    <section id="comparison" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Why Merchants Choose Us
          </h2>
        </div>

        <Card className="mt-12 overflow-hidden shadow-xl">
          <Table className="text-base">
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-1/3 font-bold text-primary pl-6">Feature</TableHead>
                <TableHead className="text-center font-bold text-primary">Pure Patriot</TableHead>
                <TableHead className="text-center font-bold text-muted-foreground">Traditional Processors</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisonData.map((item) => (
                <TableRow key={item.feature} className="hover:bg-accent/10">
                  <TableCell className="font-medium pl-6">
                    {item.feature}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-primary font-medium">{item.patriot}</span>
                  </TableCell>
                  <TableCell className="text-center">
                     <span className="text-muted-foreground line-through">{item.traditional}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </section>
  );
}
