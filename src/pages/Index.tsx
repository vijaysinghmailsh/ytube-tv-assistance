import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SupportSection from "@/components/SupportSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
