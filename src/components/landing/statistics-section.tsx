export default function StatisticsSection() {
  const stats = [
    { value: '$172B', label: 'Merchants paid $172 billion payment processing fees in 2023.' },
    { value: '#2', label: '#2 cost after payroll for most businesses.' },
    { value: '90%', label: 'merchants paying more in processing fees than expected' },
  ];

  return (
    <section id="statistics" className="py-16 sm:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-5xl md:text-6xl font-extrabold text-primary tracking-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-base md:text-lg text-muted-foreground max-w-xs mx-auto">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
