import { useState } from "react";
import gallerySales from "@/assets/gallery-sales-dashboard.jpg";
import galleryCharts from "@/assets/gallery-chart-analytics.jpg";
import galleryResponsive from "@/assets/gallery-responsive.jpg";
import galleryDataEntry from "@/assets/gallery-data-entry.jpg";
import galleryKpi from "@/assets/gallery-kpi-monitor.jpg";
import galleryFinancial from "@/assets/gallery-financial.jpg";

const items = [
  { src: gallerySales, label: "Sales Dashboard", category: "Dashboards" },
  { src: galleryCharts, label: "Chart Analytics", category: "Charts" },
  { src: galleryResponsive, label: "Responsive Design", category: "Responsive" },
  { src: galleryDataEntry, label: "Data Entry App", category: "Data Entry" },
  { src: galleryKpi, label: "KPI Monitoring", category: "Analytics" },
  { src: galleryFinancial, label: "Financial Reports", category: "Charts" },
];

const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];

const GallerySection = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <section id="gallery" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-primary mb-3 tracking-widest uppercase">Our Work</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
            Project <span className="gradient-text">Showcase</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            A glimpse into the dashboards, analytics tools, and data applications we've built for our clients.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.label}
              className="group rounded-xl overflow-hidden border border-border card-shadow hover:border-primary/30 transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 gradient-card">
                <span className="text-xs text-primary font-medium uppercase tracking-wider">{item.category}</span>
                <h3 className="font-display font-semibold mt-1">{item.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
