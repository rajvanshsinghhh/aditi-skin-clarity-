import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import MesotherapySection from "@/components/MesotherapySection";
import ClinicInfoSection from "@/components/ClinicInfoSection";
import ReviewsSection from "@/components/ReviewsSection";
import SiteFooter from "@/components/SiteFooter";

const Index = () => (
  <div className="min-h-screen">
    <SiteHeader />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <MesotherapySection />
    <ClinicInfoSection />
    <ReviewsSection />
    <SiteFooter />
  </div>
);

export default Index;
