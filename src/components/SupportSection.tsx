import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CallButton from "./CallButton";
import { 
  Tv, 
  Wifi, 
  CreditCard, 
  Settings, 
  PlayCircle, 
  Shield,
  Phone
} from "lucide-react";

const SupportSection = () => {
  const supportTopics = [
    {
      icon: <Tv className="w-8 h-8 text-youtube-red" />,
      title: "Streaming Issues",
      description: "Problems with video quality, buffering, or playback"
    },
    {
      icon: <Wifi className="w-8 h-8 text-youtube-red" />,
      title: "Connection Problems",
      description: "Network connectivity and device setup assistance"
    },
    {
      icon: <CreditCard className="w-8 h-8 text-youtube-red" />,
      title: "Billing & Payments",
      description: "Account charges, payment methods, and billing inquiries"
    },
    {
      icon: <Settings className="w-8 h-8 text-youtube-red" />,
      title: "Account Settings",
      description: "Profile management, preferences, and account recovery"
    },
    {
      icon: <PlayCircle className="w-8 h-8 text-youtube-red" />,
      title: "Channel Issues",
      description: "Missing channels, guide problems, or recording issues"
    },
    {
      icon: <Shield className="w-8 h-8 text-youtube-red" />,
      title: "Security & Privacy",
      description: "Account security, privacy settings, and safety concerns"
    }
  ];

  return (
    <section id="support" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            How Can We Help You Today?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Our expert support team is ready to assist with any YouTube TV issue
          </p>
          
          <div className="bg-gradient-to-r from-youtube-red/10 to-support-blue/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Phone className="w-6 h-6 text-youtube-red" />
              <span className="text-lg font-semibold">Need immediate assistance?</span>
            </div>
            <CallButton size="lg" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportTopics.map((topic, index) => (
            <Card key={index} className="shadow-[var(--shadow-card)] hover:shadow-lg transition-all duration-300 border border-border hover:border-youtube-red/20">
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  {topic.icon}
                </div>
                <CardTitle className="text-xl font-semibold">{topic.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-4">{topic.description}</p>
                <CallButton 
                  size="default" 
                  className="w-full"
                  phoneNumber="+1 (888) 341-7651"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportSection;