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
      case 'elite':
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
  
  const getBadgeStyle = () => {
    switch (level) {
      case 'elite':
        return 'bg-pink-500 border border-pink-300/50 shadow-[0_0_10px_rgba(236,72,153,0.5)]';
      case 'exclusive':
        return 'bg-red-500 border border-red-300/50 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
      case 'diamond':
        return 'bg-cyan-400 border border-cyan-200/50 shadow-[0_0_10px_rgba(34,211,238,0.5)] text-gray-900';
      case 'platinum':
        return 'bg-gradient-to-br from-slate-500 to-slate-600 border border-slate-300/30';
      case 'gold':
        return 'bg-gradient-to-br from-amber-600 to-amber-700 border border-amber-400/30';
      case 'bronze':
        return 'bg-gradient-to-br from-orange-700 to-orange-800 border border-orange-500/30';
      case 'silver':
        return 'bg-gradient-to-br from-gray-500 to-gray-600 border border-gray-300/30';
      case 'new':
      default:
        return 'bg-gradient-to-br from-gray-700 to-gray-800 border border-gray-600/30';
    }
  };
  
  return (
    <div 
      className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${getBadgeStyle()} text-white shadow-sm ${className}`}
      data-testid={`badge-membership-${level}`}
    >
      {getIcon()}
      {tier.name}
    </div>
  );
}
