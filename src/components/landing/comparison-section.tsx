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
    { feature: 'Credit Card Processing Fees', truleap: true, traditional: false },
    { feature: 'Monthly Fees', truleap: true, traditional: false },
    { feature: 'Same-Day Funding', truleap: true, traditional: false },
    { feature: 'Free Hardware', truleap: true, traditional: false },
    { feature: 'Transparent Pricing', truleap: true, traditional: false },
    { feature: '24/7 Customer Support', truleap: true, traditional: true },
  ];

  const IconCell = ({ value }: { value: boolean }) => (
    <div className="flex justify-center">
      {value ? (
        <Check className="h-6 w-6 text-green-500 bg-green-100 rounded-full p-1" />
      ) : (
        <X className="h-6 w-6 text-red-500 bg-red-100 rounded-full p-1" />
      )}
    </div>
  );
  
  const FeatureCell = ({ feature, value }: { feature: string; value: boolean }) => (
      <span className={`${!value ? 'line-through text-muted-foreground' : 'text-primary'}`}>
          {feature}
      </span>
  );

  return (
    <section id="comparison" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            The Pure Patriot Advantage
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See how we stack up against the old way of doing things. We're not just different; we're better for your bottom line.
          </p>
        </div>

        <Card className="mt-12 overflow-hidden shadow-xl">
          <Table className="text-base">
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-1/2 font-bold text-primary pl-6">Feature</TableHead>
                <TableHead className="text-center font-bold text-primary">Pure Patriot</TableHead>
                <TableHead className="text-center font-bold text-muted-foreground">Traditional Processors</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisonData.map((item) => (
                <TableRow key={item.feature} className="hover:bg-accent/10">
                  <TableCell className="font-medium pl-6">
                    {item.feature.includes("Fees") ? <FeatureCell feature={item.feature} value={false} /> : item.feature}
                  </TableCell>
                  <TableCell>
                    <IconCell value={item.truleap} />
                  </TableCell>
                  <TableCell>
                    <IconCell value={item.traditional} />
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
