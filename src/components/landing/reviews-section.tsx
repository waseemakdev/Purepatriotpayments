import { Card } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AnimatedSection from '../animated-section';

const testimonials = [
    {
        quote: "Switching to Pure Patriot Payments was the best decision for my auto shop. The savings are real, and the same-day funding is a game-changer for my cash flow.",
        name: 'Michael B.',
        business: 'Owner, Precision Auto Repair',
        avatarUrl: 'https://plus.unsplash.com/premium_photo-1666265087928-fe19db9887ad?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        dataAiHint: 'happy customer'
    },
    {
        quote: "We've saved thousands in processing fees since we joined. Their team is always available, and the compliance guidance gave us total peace of mind.",
        name: 'Sarah L.',
        business: 'Manager, The Corner Cafe',
        avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        dataAiHint: 'smiling person'
    },
    {
        quote: "The free terminal and no monthly fees sounded too good to be true, but it's all real. Finally, a payment processor that's actually on the side of small businesses.",
        name: 'David G.',
        business: 'Founder, Patriot Gear & Goods',
        avatarUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        dataAiHint: 'store owner'
    }
];

export default function ReviewsSection() {
    return (
        <AnimatedSection>
            <section id="reviews" className="py-20 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                            What Our Merchants Say
                        </h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Real stories from business owners who have declared their financial independence.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                                <Card key={testimonial.name} className="flex flex-col justify-between bg-card/50 shadow-lg p-6">
                                <div>
                                    <Quote className="h-8 w-8 text-accent mb-4" />
                                    <p className="text-muted-foreground mb-6">{testimonial.quote}</p>
                                </div>
                                <div className="flex items-center gap-4 mt-auto">
                                    <Avatar>
                                        <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint}/>
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold text-primary">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </AnimatedSection>
    )
}