const steps = [
  { num: "01", title: "Discovery", desc: "We learn your workflows, pain points, and goals to map out the perfect solution." },
  { num: "02", title: "Design & Prototype", desc: "Interactive prototypes let you see and refine the app before a single line of production code." },
  { num: "03", title: "Development", desc: "Agile sprints with weekly demos keep you in control as we build your application." },
  { num: "04", title: "Launch & Support", desc: "We deploy, train your team, and provide ongoing maintenance to keep things running smoothly." },
];

const ProcessSection = () => (
  <section id="process" className="section-padding bg-card">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-sm font-medium text-primary mb-3 tracking-widest uppercase">How We Work</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
          From Idea to <span className="gradient-text">Launch</span>
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">A transparent, collaborative process designed to deliver results on time and on budget.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={s.num} className="relative gradient-card rounded-xl border border-border p-8 text-center">
            <span className="text-5xl font-display font-bold text-primary/15">{s.num}</span>
            <h3 className="font-display text-lg font-semibold mt-2 mb-3">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
