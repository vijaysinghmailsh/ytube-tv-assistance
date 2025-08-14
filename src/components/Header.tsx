import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card shadow-[var(--shadow-card)] border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-youtube-red rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-sm">YT</span>
          </div>
          <span className="text-xl font-semibold text-foreground">YouTube TV Support</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex items-center space-x-4">
            <a href="#support" className="text-muted-foreground hover:text-foreground transition-colors">
              Support
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          
          <Button variant="call" size="default" className="gap-2">
            <Phone className="w-4 h-4" />
            Call Now
          </Button>
        </div>
        
        <div className="md:hidden">
          <Button variant="call" size="sm" className="gap-1">
            <Phone className="w-3 h-3" />
            Call
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;