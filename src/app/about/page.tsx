import React from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AnimatedSection from '@/components/animated-section';
import { Quote } from 'lucide-react';

const AboutUsPage: React.FC = () => {
    const teamMembers = [
        {
            name: 'E.J. Ridings',
            role: 'Founder & CEO',
            imageUrl: '/EJ profile.jpg',
            bio: 'Veteran of Wall Street and Main Street, E.J. is a freedom-driven innovator dedicated to fintech reform and empowering American businesses.'
        },
        {
            name: 'Jane Smith',
            role: 'Chief Operating Officer',
            imageUrl: 'https://placehold.co/400x400.png',
            dataAiHint: 'professional woman portrait',
            bio: 'Jane orchestrates our daily operations with precision, ensuring our promise of seamless service is always met.'
        },
        {
            name: 'John Doe',
            role: 'Head of Merchant Success',
            imageUrl: 'https://placehold.co/400x400.png',
            dataAiHint: 'professional man portrait',
            bio: 'John leads the charge in supporting our merchants, making sure every business gets the tools and guidance they need to thrive.'
        }
    ];

    const testimonials = [
        {
            quote: "Switching to Pure Patriot Payments was the best decision for my auto shop. The savings are real, and the same-day funding is a game-changer for my cash flow.",
            name: 'Michael B.',
            business: 'Owner, Precision Auto Repair',
            avatarUrl: 'https://placehold.co/100x100.png',
            dataAiHint: 'happy customer'
        },
        {
            quote: "We've saved thousands in processing fees since we joined. Their team is always available, and the compliance guidance gave us total peace of mind.",
            name: 'Sarah L.',
            business: 'Manager, The Corner Cafe',
            avatarUrl: 'https://placehold.co/100x100.png',
            dataAiHint: 'smiling person'
        },
        {
            quote: "The free terminal and no monthly fees sounded too good to be true, but it's all real. Finally, a payment processor that's actually on the side of small businesses.",
            name: 'David G.',
            business: 'Founder, Patriot Gear & Goods',
            avatarUrl: 'https://placehold.co/100x100.png',
            dataAiHint: 'store owner'
        }
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 bg-background pt-20">
                <AnimatedSection>
                    <section id="about-hero" className="py-20 md:py-32 bg-card/50">
                        <div className="container mx-auto px-4 md:px-6">
                            <div className="grid md:grid-cols-2 items-center gap-12">
                                <div className="relative h-96 w-full">
                                    <Image
                                        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Our Team"
                                        layout="fill"
                                        objectFit="cover"
                                        className="rounded-xl shadow-2xl"
                                        data-ai-hint="business team working"
                                    />
                                </div>
                                <div className="space-y-6 text-center md:text-left">
                                    <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                       The Patriots Behind the Payments Revolution
                                    </h1>
                                    <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                                        We're not just a payment processor. We're a partner in your success, dedicated to American values of freedom, integrity, and community.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                <AnimatedSection>
                    <section id="mission" className="py-20 md:py-24">
                        <div className="container mx-auto px-4 md:px-6">
                            <div className="grid md:grid-cols-2 items-center gap-12">
                                <div className="relative h-80 md:h-[400px] w-full">
                                    <Image
                                        src="https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Our Mission"
                                        layout="fill"
                                        objectFit="cover"
                                        className="rounded-xl shadow-2xl"
                                        data-ai-hint="company mission statement"
                                    />
                                </div>
                                <div className="space-y-6">
                                    <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                                        Our Mission: Your Financial Freedom
                                    </h2>
                                    <p className="text-lg text-muted-foreground">
                                        Pure Patriot Payments was founded on a simple but powerful premise: the American business owner deserves better. We saw a system rigged with hidden fees, confusing statements, and a lack of support for the merchants who are the backbone of our economy.
                                    </p>
                                    <p className="text-lg text-muted-foreground">
                                        Our mission is to provide transparent, fair, and honest payment processing. We empower you to eliminate fees, take control of your revenue, and grow your business on your own terms. We fight for your freedom from predatory practices, so you can focus on your passion.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                <AnimatedSection>
                    <section id="team" className="py-20 md:py-24 bg-card/50">
                        <div className="container mx-auto px-4 md:px-6">
                            <div className="text-center max-w-3xl mx-auto mb-16">
                                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
                                    Meet Our Team
                                </h2>
                                <p className="mt-4 text-lg text-muted-foreground">
                                    The dedicated patriots behind our mission to serve you.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {teamMembers.map((member) => (
                                    <Card key={member.name} className="text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                                        <div className="relative h-64 w-full">
                                          <Image src={member.imageUrl} alt={member.name} layout="fill" objectFit="cover" data-ai-hint={member.dataAiHint || 'professional portrait'} />
                                        </div>
                                        <CardHeader className="p-6">
                                            <CardTitle className="font-headline text-2xl text-primary">{member.name}</CardTitle>
                                            <p className="text-accent font-semibold">{member.role}</p>
                                        </CardHeader>
                                        <CardContent className="p-6 pt-0">
                                            <p className="text-muted-foreground">{member.bio}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </section>
                </AnimatedSection>
                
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
            </main>
            <Footer />
        </div>
    );
};

export default AboutUsPage;
