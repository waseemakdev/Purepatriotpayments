
export default function TrustedBySection() {
    const logos = [
        { name: 'Company A', dataAiHint: 'logo company' },
        { name: 'Company B', dataAiHint: 'logo business' },
        { name: 'Company C', dataAiHint: 'logo technology' },
        { name: 'Company D', dataAiHint: 'logo brand' },
        { name: 'Company E', dataAiHint: 'logo design' },
    ];

    return (
        <section id="trusted-by" className="py-16 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <h3 className="text-center font-semibold text-muted-foreground tracking-wider uppercase">
                    Trusted by Leading US Merchants
                </h3>
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-8 gap-x-12 items-center justify-items-center">
                    {logos.map((logo) => (
                        <div key={logo.name} className="flex items-center justify-center">
                           <img
                            src={`https://placehold.co/140x50.png`}
                            alt={logo.name}
                            data-ai-hint={logo.dataAiHint}
                            className="grayscale hover:grayscale-0 transition-all duration-300"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
