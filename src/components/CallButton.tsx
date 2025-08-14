import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

interface CallButtonProps {
  phoneNumber?: string;
  size?: "sm" | "default" | "lg" | "xl";
  className?: string;
}

const CallButton = ({ 
  phoneNumber = "+1 (888) 341-7651", 
  size = "xl",
  className = ""
}: CallButtonProps) => {
  const handleCall = () => {
    window.location.href = `tel:${phoneNumber.replace(/\D/g, "")}`;
  };

  return (
    <Button 
      variant="call" 
      size={size} 
      onClick={handleCall}
      className={`gap-3 ${className}`}
    >
      <Phone className="w-6 h-6" />
      <div className="text-left">
        <div className="text-sm font-normal opacity-90">Call Now</div>
        <div className="text-lg font-bold">{phoneNumber}</div>
      </div>
    </Button>
  );
};

export default CallButton;