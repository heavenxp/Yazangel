import { Badge } from "@/components/ui/badge";
import { MEMBERSHIP_TIERS, type MembershipLevel } from "@shared/membership";
import { Crown, Shield, Gem, Award } from "lucide-react";

interface MembershipBadgeProps {
  level: MembershipLevel;
  showIcon?: boolean;
  className?: string;
}

export default function MembershipBadge({ level, showIcon = true, className = "" }: MembershipBadgeProps) {
  const tier = MEMBERSHIP_TIERS[level];
  
  const getIcon = () => {
    if (!showIcon) return null;
    
    switch (level) {
      case 'exclusive':
        return <Gem className="w-3 h-3 mr-1" />;
      case 'diamond':
      case 'platinum':
        return <Crown className="w-3 h-3 mr-1" />;
      case 'gold':
      case 'bronze':
        return <Award className="w-3 h-3 mr-1" />;
      case 'silver':
        return <Shield className="w-3 h-3 mr-1" />;
      default:
        return null;
    }
  };
  
  return (
    <Badge 
      className={`bg-gradient-to-r ${tier.gradient} text-white border-0 ${className}`}
      data-testid={`badge-membership-${level}`}
    >
      {getIcon()}
      {tier.name}
    </Badge>
  );
}
