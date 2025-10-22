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
  
  const getGradientClass = () => {
    switch (level) {
      case 'legendary':
        return 'from-amber-500 via-yellow-300 to-amber-600';
      case 'exclusive':
        return 'from-rose-500 via-red-500 to-orange-600';
      case 'diamond':
        return 'from-purple-500 via-fuchsia-500 to-pink-600';
      case 'platinum':
        return 'from-cyan-400 via-blue-500 to-indigo-600';
      case 'gold':
        return 'from-yellow-500 via-amber-400 to-yellow-600';
      case 'bronze':
        return 'from-amber-700 via-orange-600 to-amber-800';
      case 'silver':
        return 'from-slate-300 via-gray-400 to-slate-500';
      case 'new':
      default:
        return 'from-black via-gray-900 to-black';
    }
  };
  
  return (
    <div 
      className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-bold bg-gradient-to-r ${getGradientClass()} text-white shadow-lg ${className}`}
      data-testid={`badge-membership-${level}`}
    >
      {getIcon()}
      {tier.name}
    </div>
  );
}
