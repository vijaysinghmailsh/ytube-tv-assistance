import { Card, CardContent } from "@/components/ui/card";
import CallButton from "./CallButton";
import heroImage from "@/assets/youtube-tv-support-hero.jpg";
import { Phone, Clock, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-background to-neutral-light py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              YouTube TV
              <span className="block text-youtube-red">Support Center</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Get immediate assistance with your YouTube TV service. Our expert support team is available 24/7 to help resolve any issues quickly.
            </p>
            
            <div className="mb-8">
              <CallButton />
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <Clock className="w-8 h-8 text-youtube-red mb-2" />
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 text-youtube-red mb-2" />
                <span className="text-sm font-medium">Instant Help</span>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-8 h-8 text-youtube-red mb-2" />
                <span className="text-sm font-medium">Expert Team</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src={heroImage} 
              alt="YouTube TV Customer Support" 
              className="rounded-2xl shadow-[var(--shadow-card)] w-full"
            />
            <Card className="absolute -bottom-6 -left-6 bg-card shadow-[var(--shadow-card)] border-2 border-youtube-red/20">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-youtube-red">+1 (888) 341-7651</div>
                  <div className="text-sm text-muted-foreground">Call for immediate support</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;