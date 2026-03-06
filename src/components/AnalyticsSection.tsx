import analyticsImg from "@/assets/analytics-dashboard.jpg";
import { TrendingUp, PieChart, Activity } from "lucide-react";

const features = [
  { icon: TrendingUp, title: "Revenue Tracking", desc: "Monitor revenue streams with real-time line and bar charts that update as data flows in." },
  { icon: PieChart, title: "Distribution Analysis", desc: "Visualize category breakdowns with interactive pie charts and drill-down capabilities." },
  { icon: Activity, title: "Live KPI Monitoring", desc: "Track key performance indicators with live widgets that alert you when metrics shift." },
];

const AnalyticsSection = () => (
  <section id="analytics" className="section-padding bg-card">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="rounded-xl overflow-hidden border border-border card-shadow">
          <img src={analyticsImg} alt="Analytics dashboard with charts and graphs" className="w-full h-auto" />
        </div>

        {/* Content */}
        <div>
          <p className="text-sm font-medium text-accent mb-3 tracking-widest uppercase">Analytics Power</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-6">
            Turn Raw Data Into<br /><span className="gradient-text">Actionable Insights</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Our analytics dashboards transform your business data into clear, visual stories. Bar charts, line graphs, pie charts, and KPI cards — everything you need to make data-driven decisions.
          </p>

          <div className="space-y-6">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-display font-semibold mb-1">{f.title}</h4>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AnalyticsSection;
