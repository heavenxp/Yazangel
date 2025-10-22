import { Badge } from "@/components/ui/badge";
import { MEMBERSHIP_TIERS, type MembershipLevel } from "@shared/membership";
import { Crown, Shield } from "lucide-react";

interface MembershipBadgeProps {
  level: MembershipLevel;
  showIcon?: boolean;
  className?: string;
}

export default function MembershipBadge({ level, showIcon = true, className = "" }: MembershipBadgeProps) {
  const tier = MEMBERSHIP_TIERS[level];
  
  return (
    <Badge 
      className={`bg-gradient-to-r ${tier.gradient} text-white border-0 ${className}`}
      data-testid={`badge-membership-${level}`}
    >
      {showIcon && (
        level === 'diamond' || level === 'platinum' ? (
          <Crown className="w-3 h-3 mr-1" />
        ) : level === 'gold' || level === 'silver' ? (
          <Shield className="w-3 h-3 mr-1" />
        ) : null
      )}
      {tier.name}
    </Badge>
  );
}
