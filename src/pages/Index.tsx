import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AnalyticsSection from "@/components/AnalyticsSection";
import DashboardSection from "@/components/DashboardSection";
import ProcessSection from "@/components/ProcessSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <AnalyticsSection />
    <DashboardSection />
    <ProcessSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
