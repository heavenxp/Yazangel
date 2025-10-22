import { MEMBERSHIP_TIERS, type MembershipLevel } from "@shared/membership";
import { Crown, Shield, Gem, Award, Sparkles } from "lucide-react";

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
      case 'legendary':
        return <Crown className="w-3 h-3 mr-1" />;
      case 'exclusive':
        return <Sparkles className="w-3 h-3 mr-1" />;
      case 'diamond':
        return <Gem className="w-3 h-3 mr-1" />;
      case 'platinum':
        return <Crown className="w-3 h-3 mr-1" />;
      case 'gold':
        return <Award className="w-3 h-3 mr-1" />;
      case 'bronze':
        return <Award className="w-3 h-3 mr-1" />;
      case 'silver':
        return <Shield className="w-3 h-3 mr-1" />;
      default:
        return null;
    }
  };
  
  return (
    <div 
      className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-bold bg-gradient-to-r ${tier.gradient} text-white shadow-lg ${className}`}
      data-testid={`badge-membership-${level}`}
    >
      {getIcon()}
      {tier.name}
    </div>
  );
}
