import { MEMBERSHIP_TIERS, type MembershipLevel } from "@shared/membership";
import { Crown, Shield, Gem, Award, Sparkles, Trophy, Star, Zap } from "lucide-react";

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
        return <Zap className="w-3 h-3 mr-1" />;
      case 'exclusive':
        return <Sparkles className="w-3 h-3 mr-1" />;
      case 'diamond':
        return <Gem className="w-3 h-3 mr-1" />;
      case 'platinum':
        return <Crown className="w-3 h-3 mr-1" />;
      case 'gold':
        return <Trophy className="w-3 h-3 mr-1" />;
      case 'bronze':
        return <Star className="w-3 h-3 mr-1" />;
      case 'silver':
        return <Shield className="w-3 h-3 mr-1" />;
      default:
        return null;
    }
  };
  
  const getGradientClass = () => {
    switch (level) {
      case 'legendary':
        return 'from-yellow-400 via-amber-300 to-yellow-500';
      case 'exclusive':
        return 'from-pink-500 via-rose-400 to-red-500';
      case 'diamond':
        return 'from-violet-600 via-purple-500 to-fuchsia-600';
      case 'platinum':
        return 'from-sky-400 via-cyan-300 to-blue-500';
      case 'gold':
        return 'from-yellow-600 via-yellow-500 to-amber-500';
      case 'bronze':
        return 'from-orange-700 via-orange-500 to-amber-700';
      case 'silver':
        return 'from-gray-400 via-slate-300 to-gray-500';
      case 'new':
      default:
        return 'from-gray-800 via-gray-900 to-black';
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
