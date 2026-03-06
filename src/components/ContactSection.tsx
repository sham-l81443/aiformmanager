import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <p className="text-sm font-medium text-primary mb-3 tracking-widest uppercase">Get In Touch</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-6">
              Ready to <span className="gradient-text">Build</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Tell us about your project and we'll get back to you within 24 hours with a free consultation and project estimate.
            </p>

            <div className="space-y-5">
              {[
                { icon: Mail, text: "hello@apexdev.io" },
                { icon: Phone, text: "+1 (555) 123-4567" },
                { icon: MapPin, text: "Remote-first, worldwide" },
              ].map((c) => (
                <div key={c.text} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <c.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-secondary-foreground">{c.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="gradient-card rounded-xl border border-border p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Mail className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Full Name</label>
                  <input required className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Email</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-1.5 block">Tell Us About Your Project</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" placeholder="Describe what you need..." />
                </div>
                <button type="submit" className="w-full px-6 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity glow-shadow">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
