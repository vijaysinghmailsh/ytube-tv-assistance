import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-neutral-dark text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-youtube-red rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">YT</span>
              </div>
              <span className="text-xl font-semibold">YouTube TV Support</span>
            </div>
            <p className="text-gray-300 mb-6">
              Get immediate help with your YouTube TV service. Our support team is ready to assist you.
            </p>
            <Button variant="call" size="lg" className="gap-2">
              <Phone className="w-5 h-5" />
              +1 (888) 341-7651
            </Button>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support Hours</h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>24/7 Phone Support</span>
              </div>
              <p className="text-sm">Monday - Sunday</p>
              <p className="text-sm">Available anytime</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Methods</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Phone: +1 (888) 341-7651</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>Call for immediate assistance</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 YouTube TV Support. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;