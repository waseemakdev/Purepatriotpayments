import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, XCircle } from 'lucide-react';
import Image from 'next/image';

export default function ComparisonSection() {
    const comparisonData = [
    { feature: 'Monthly Fees', patriot: '$0', traditional: '$50–$150' },
    { feature: 'Equipment Lease', patriot: '100% Free Hardware', traditional: 'Often $500–$1,000' },
    { feature: 'Hidden Fees', patriot: 'Zero Hidden Fees', traditional: 'Buried in statements' },
    { feature: 'Long Contracts', patriot: 'No Contracts, Cancel Anytime', traditional: '2–3 years + auto-renewal' },
    { feature: 'Generic Support', patriot: 'Live U.S. Based Advisors', traditional: 'Offshore call centers' },
    { feature: 'Swipe Fees', patriot: 'You Keep 100% of Revenue', traditional: 'You Pay 2%–4%' },
    { feature: 'Legal Guidance', patriot: 'Fully Compliant Setup', traditional: "You're on your own" },
  ];

  return (
    <section id="comparison" className="relative py-20 md:py-32">
       <div className="absolute inset-0">
        <Image
          src="https://plus.unsplash.com/premium_photo-1677529496896-fa961d805d8f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Abstract background"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="abstract background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
      </div>
      <div className="relative container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            The Pure Patriot Advantage
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See how we stack up against the old way of doing things. The difference is clear.
          </p>
        </div>

        <Card className="mt-12 overflow-hidden shadow-2xl border-none bg-transparent">
          <div className="grid grid-cols-3">
            <div className="col-span-1 bg-muted/30 p-6 font-bold text-primary flex items-center">
              Feature
            </div>
            <div className="col-span-1 bg-primary/90 text-primary-foreground p-6 text-center font-bold">
              Pure Patriot
            </div>
             <div className="col-span-1 bg-muted/60 text-muted-foreground p-6 text-center font-bold">
              Traditional Processors
            </div>
          </div>
          <Table className="text-base">
            <TableBody>
              {comparisonData.map((item, index) => (
                <TableRow key={item.feature} className={`border-0 ${index % 2 === 0 ? 'bg-background/80' : 'bg-muted/50'} hover:bg-accent/20`}>
                  <TableCell className="w-1/3 font-medium text-foreground py-5 px-6">
                    {item.feature}
                  </TableCell>
                  <TableCell className="w-1/3 text-center py-5 px-6">
                    <div className="flex items-center justify-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">{item.patriot}</span>
                    </div>
                  </TableCell>
                  <TableCell className="w-1/3 text-center py-5 px-6">
                     <div className="flex items-center justify-center gap-2 text-red-600">
                        <XCircle className="h-5 w-5" />
                        <span className="font-medium text-muted-foreground">{item.traditional}</span>
                    </div>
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
