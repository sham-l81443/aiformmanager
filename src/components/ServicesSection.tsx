import { BarChart3, Smartphone, Database, Zap, Shield, Code } from "lucide-react";

const services = [
  { icon: Database, title: "Data Entry Systems", desc: "Custom web apps for efficient data capture, validation, and management that replace clunky spreadsheets." },
  { icon: BarChart3, title: "Analytics Dashboards", desc: "Real-time analytics with interactive charts and KPIs that give you instant visibility into your business." },
  { icon: Smartphone, title: "Mobile-Friendly Design", desc: "Responsive applications that work flawlessly on phones, tablets, and desktops — access data anywhere." },
  { icon: Zap, title: "Fast Data Lookup", desc: "Lightning-fast search and filtering across your datasets so you find what you need in seconds." },
  { icon: Shield, title: "Secure & Reliable", desc: "Enterprise-grade security with role-based access control and encrypted data at rest and in transit." },
  { icon: Code, title: "Custom Development", desc: "Tailored solutions built from scratch to match your exact workflows — no cookie-cutter templates." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-sm font-medium text-primary mb-3 tracking-widest uppercase">What We Build</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
          Solutions That <span className="gradient-text">Transform</span> Your Operations
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">
          From data entry to analytics, we build web applications that streamline your workflows and unlock business insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="gradient-card rounded-xl border border-border p-8 hover:border-primary/30 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
              <s.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
