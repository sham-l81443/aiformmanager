import dataEntryImg from "@/assets/data-entry-preview.jpg";

const DashboardSection = () => (
  <section id="dashboard" className="section-padding">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div>
          <p className="text-sm font-medium text-primary mb-3 tracking-widest uppercase">Data Entry</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-6">
            Streamlined Data Entry<br /><span className="gradient-text">Built for Speed</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Replace error-prone spreadsheets with custom data entry applications. Smart forms with validation, editable tables, and batch operations — designed for teams that handle high volumes of data daily.
          </p>
          <ul className="space-y-3">
            {["Real-time input validation & error prevention", "Editable data tables with inline editing", "Batch import/export capabilities", "Role-based access & audit trails"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-secondary-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="rounded-xl overflow-hidden border border-border card-shadow">
          <img src={dataEntryImg} alt="Custom data entry form web application" className="w-full h-auto" />
        </div>
      </div>
    </div>
  </section>
);

export default DashboardSection;
