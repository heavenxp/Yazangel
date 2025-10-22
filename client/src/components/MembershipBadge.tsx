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
        return 'from-indigo-500 via-purple-500 to-pink-500';
      case 'exclusive':
        return 'from-red-600 via-rose-500 to-pink-600';
      case 'diamond':
        return 'from-cyan-400 via-blue-300 to-purple-400';
      case 'platinum':
        return 'from-slate-400 via-zinc-300 to-slate-500';
      case 'gold':
        return 'from-amber-500 via-yellow-400 to-orange-500';
      case 'bronze':
        return 'from-orange-600 via-amber-600 to-yellow-700';
      case 'silver':
        return 'from-gray-300 via-slate-200 to-gray-400';
      case 'new':
      default:
        return 'from-gray-900 via-black to-gray-900';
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
