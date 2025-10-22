// Membership tier system

export type MembershipLevel = 'new' | 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export interface MembershipTier {
  level: MembershipLevel;
  name: string;
  minSpent: number; // in cents
  minDays: number;
  color: string; // Tailwind color class
  gradient: string; // Gradient for badge
  benefits: string[];
}

export const MEMBERSHIP_TIERS: Record<MembershipLevel, MembershipTier> = {
  new: {
    level: 'new',
    name: 'New Member',
    minSpent: 0,
    minDays: 0,
    color: 'text-gray-400',
    gradient: 'from-gray-400 to-gray-500',
    benefits: [
      'Access to all profiles',
      'Favorite profiles',
      'Basic messaging'
    ]
  },
  bronze: {
    level: 'bronze',
    name: 'Bronze Member',
    minSpent: 5000, // $50
    minDays: 7,
    color: 'text-amber-600',
    gradient: 'from-amber-600 to-amber-700',
    benefits: [
      'Priority support',
      'Unlock 5 blurred profiles/month',
      'Enhanced profile visibility'
    ]
  },
  silver: {
    level: 'silver',
    name: 'Silver Member',
    minSpent: 25000, // $250
    minDays: 30,
    color: 'text-slate-400',
    gradient: 'from-slate-300 to-slate-500',
    benefits: [
      'All Bronze benefits',
      'Unlock 15 blurred profiles/month',
      'Verified member badge',
      'Advanced search filters'
    ]
  },
  gold: {
    level: 'gold',
    name: 'Gold Member',
    minSpent: 50000, // $500
    minDays: 90,
    color: 'text-yellow-500',
    gradient: 'from-yellow-400 to-yellow-600',
    benefits: [
      'All Silver benefits',
      'Unlimited profile unlocks',
      'Featured in search results',
      'Private messaging priority'
    ]
  },
  platinum: {
    level: 'platinum',
    name: 'Platinum Member',
    minSpent: 100000, // $1000
    minDays: 180,
    color: 'text-cyan-400',
    gradient: 'from-cyan-300 to-cyan-600',
    benefits: [
      'All Gold benefits',
      'VIP support (24/7)',
      'Early access to new features',
      'Concierge service'
    ]
  },
  diamond: {
    level: 'diamond',
    name: 'Diamond Member',
    minSpent: 250000, // $2500
    minDays: 365,
    color: 'text-purple-400',
    gradient: 'from-purple-400 via-pink-400 to-purple-600',
    benefits: [
      'All Platinum benefits',
      'Personal account manager',
      'Exclusive events access',
      'Premium partner status',
      'Lifetime VIP benefits'
    ]
  }
};

export function calculateMembershipLevel(totalSpentCents: number, accountAgeDays: number): MembershipLevel {
  const levels: MembershipLevel[] = ['diamond', 'platinum', 'gold', 'silver', 'bronze', 'new'];
  
  for (const level of levels) {
    const tier = MEMBERSHIP_TIERS[level];
    if (totalSpentCents >= tier.minSpent && accountAgeDays >= tier.minDays) {
      return level;
    }
  }
  
  return 'new';
}

export function getNextTier(currentLevel: MembershipLevel): MembershipTier | null {
  const levels: MembershipLevel[] = ['new', 'bronze', 'silver', 'gold', 'platinum', 'diamond'];
  const currentIndex = levels.indexOf(currentLevel);
  
  if (currentIndex === -1 || currentIndex === levels.length - 1) {
    return null;
  }
  
  return MEMBERSHIP_TIERS[levels[currentIndex + 1]];
}

export function getProgressToNextLevel(totalSpentCents: number, accountAgeDays: number, currentLevel: MembershipLevel): {
  spentProgress: number; // 0-100
  daysProgress: number; // 0-100
  spentNeeded: number; // in cents
  daysNeeded: number;
} {
  const nextTier = getNextTier(currentLevel);
  
  if (!nextTier) {
    return {
      spentProgress: 100,
      daysProgress: 100,
      spentNeeded: 0,
      daysNeeded: 0
    };
  }
  
  const currentTier = MEMBERSHIP_TIERS[currentLevel];
  const spentNeeded = nextTier.minSpent - totalSpentCents;
  const daysNeeded = nextTier.minDays - accountAgeDays;
  
  const spentProgress = Math.min(100, (totalSpentCents / nextTier.minSpent) * 100);
  const daysProgress = Math.min(100, (accountAgeDays / nextTier.minDays) * 100);
  
  return {
    spentProgress,
    daysProgress,
    spentNeeded: Math.max(0, spentNeeded),
    daysNeeded: Math.max(0, daysNeeded)
  };
}

export function formatCurrency(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
