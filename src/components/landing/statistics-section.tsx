export default function StatisticsSection() {
  const stats = [
    { value: '$10B+', label: 'Total Payment Volume' },
    { value: '#1', label: 'In Merchant Satisfaction' },
    { value: '99.9%', label: 'Uptime Guarantee' },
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
              <p className="mt-2 text-base md:text-lg text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
