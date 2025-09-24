import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import PersonalizedForecasting from "@/components/PersonalizedForecasting";
import PopulationLogistics from "@/components/PopulationLogistics";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      <PersonalizedForecasting />
      <PopulationLogistics />
      <Footer />
    </div>
  );
};

export default Index;
