
export default function TrustedBySection() {
    const logos = [
        { name: 'Trust 1', src: '/trust1.png' },
        { name: 'Trust 2', src: '/trust2.png' },
        { name: 'Trust 3', src: '/trust3.png' },
        { name: 'Trust 4', src: '/trust4.png' },
        { name: 'Trust 5', src: '/trust5.png' },
        { name: 'Trust 6', src: '/trust6.png' },
    ];

    return (
        <section id="trusted-by" className="py-16 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <h3 className="text-center font-semibold text-muted-foreground tracking-wider uppercase">
                    Trusted by Leading US Merchants
                </h3>
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-8 gap-x-12 items-center justify-items-center">
                    {logos.map((logo) => (
                        <div key={logo.name} className="flex items-center justify-center">
                           <img
                            src={logo.src}
                            alt={logo.name}
                            className="grayscale hover:grayscale-0 transition-all duration-300"
                            width={140}
                            height={50}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
