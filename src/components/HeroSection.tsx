import dashboardImg from "@/assets/dashboard-preview.jpg";

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center section-padding pt-32" style={{ background: "var(--gradient-hero)" }}>
    {/* Subtle grid overlay */}
    <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: "linear-gradient(hsl(210 20% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 20% 50%) 1px, transparent 1px)",
      backgroundSize: "60px 60px"
    }} />

    <div className="container mx-auto relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="inline-block px-4 py-1.5 rounded-full border border-border bg-secondary text-sm text-muted-foreground mb-6 animate-fade-up">
          🚀 Custom Web Apps That Drive Results
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] animate-fade-up" style={{ animationDelay: "0.1s" }}>
          We Build Web Apps<br />
          That <span className="gradient-text">Accelerate</span><br />
          Your Business
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Custom data entry systems, analytics dashboards, and mobile-friendly web applications — designed to boost your data lookup and supercharge operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity glow-shadow"
          >
            Start Your Project
          </button>
          <button
            onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 rounded-lg border border-border text-foreground font-medium hover:bg-secondary transition-colors"
          >
            See Our Work
          </button>
        </div>
      </div>

      {/* Dashboard preview */}
      <div className="max-w-5xl mx-auto mt-8 animate-fade-up rounded-xl overflow-hidden border border-border card-shadow" style={{ animationDelay: "0.4s" }}>
        <img src={dashboardImg} alt="Custom dashboard web application preview" className="w-full h-auto" />
      </div>
    </div>
  </section>
);

export default HeroSection;
