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
        return 'bg-black border border-gray-600 text-white';
      case 'exclusive':
        return 'bg-[#FF0000] border border-red-200 text-white';
      case 'diamond':
        return 'bg-[#00D9FF] border border-cyan-100 text-gray-900';
      case 'platinum':
        return 'bg-gradient-to-br from-zinc-500 to-zinc-600 border border-zinc-400/40';
      case 'gold':
        return 'bg-gradient-to-br from-yellow-500 to-yellow-600 border border-yellow-400/30';
      case 'bronze':
        return 'bg-gradient-to-br from-orange-700 to-orange-800 border border-orange-500/30';
      case 'silver':
        return 'bg-gradient-to-br from-slate-200 to-slate-300 border border-slate-100/50 text-gray-900';
      case 'new':
      default:
        return 'bg-gradient-to-br from-purple-600 to-purple-700 border border-purple-400/30';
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
