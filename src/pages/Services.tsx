import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import TroubleshootSection from "@/components/TroubleshootSection";
import Footer from "@/components/Footer";

const Services = () => (
  <div className="min-h-screen bg-background pt-20">
    <Navbar />
    <ServicesSection />
    <TroubleshootSection />
    <Footer />
  </div>
);

export default Services;
