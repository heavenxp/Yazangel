// Membership tier system with patronage

export type MembershipLevel = 'new' | 'silver' | 'bronze' | 'gold' | 'platinum' | 'diamond' | 'exclusive';

export interface MembershipTier {
  level: MembershipLevel;
  name: string;
  minSpent: number; // in cents
  minDays: number;
  minPatrons: number; // number of active patrons required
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
    minPatrons: 0,
    color: 'text-gray-400',
    gradient: 'from-gray-400 to-gray-500',
    benefits: [
      'Access to all profiles',
      'Favorite profiles',
      'Basic messaging'
    ]
  },
  silver: {
    level: 'silver',
    name: 'Silver',
    minSpent: 5000, // $50
    minDays: 7,
    minPatrons: 5,
    color: 'text-slate-400',
    gradient: 'from-slate-300 to-slate-500',
    benefits: [
      'Priority support',
      'Unlock 5 blurred profiles/month',
      'Enhanced profile visibility',
      'Verified member badge'
    ]
  },
  bronze: {
    level: 'bronze',
    name: 'Bronze Member',
    minSpent: 15000, // $150
    minDays: 14,
    minPatrons: 15,
    color: 'text-amber-600',
    gradient: 'from-amber-600 to-amber-700',
    benefits: [
      'All Silver benefits',
      'Unlock 10 blurred profiles/month',
      'Custom profile themes',
      'Priority messaging'
    ]
  },
  gold: {
    level: 'gold',
    name: 'Gold',
    minSpent: 50000, // $500
    minDays: 30,
    minPatrons: 30,
    color: 'text-yellow-500',
    gradient: 'from-yellow-400 to-yellow-600',
    benefits: [
      'All Bronze benefits',
      'Unlock 25 blurred profiles/month',
      'Featured in search results',
      'Advanced search filters',
      'Private messaging priority'
    ]
  },
  platinum: {
    level: 'platinum',
    name: 'Platinum Member',
    minSpent: 100000, // $1000
    minDays: 90,
    minPatrons: 75,
    color: 'text-cyan-400',
    gradient: 'from-cyan-300 to-cyan-600',
    benefits: [
      'All Gold benefits',
      'Unlimited profile unlocks',
      'VIP support (24/7)',
      'Early access to new features',
      'Concierge service'
    ]
  },
  diamond: {
    level: 'diamond',
    name: 'Diamond Member',
    minSpent: 250000, // $2500
    minDays: 180,
    minPatrons: 150,
    color: 'text-purple-400',
    gradient: 'from-purple-400 via-pink-400 to-purple-600',
    benefits: [
      'All Platinum benefits',
      'Personal account manager',
      'Exclusive events access',
      'Premium partner status',
      'Custom branding options'
    ]
  },
  exclusive: {
    level: 'exclusive',
    name: 'Exclusive',
    minSpent: 500000, // $5000
    minDays: 365,
    minPatrons: 500,
    color: 'text-pink-500',
    gradient: 'from-pink-500 via-rose-500 to-purple-600',
    benefits: [
      'All Diamond benefits',
      'Lifetime VIP status',
      'Elite networking events',
      'Dedicated concierge team',
      'Platform revenue share',
      'Custom feature requests'
    ]
  }
};

export function calculateMembershipLevel(totalSpentCents: number, accountAgeDays: number, patronCount: number = 0): MembershipLevel {
  const levels: MembershipLevel[] = ['exclusive', 'diamond', 'platinum', 'gold', 'bronze', 'silver', 'new'];
  
  for (const level of levels) {
    const tier = MEMBERSHIP_TIERS[level];
    if (totalSpentCents >= tier.minSpent && accountAgeDays >= tier.minDays && patronCount >= tier.minPatrons) {
      return level;
    }
  }
  
  return 'new';
}

export function getNextTier(currentLevel: MembershipLevel): MembershipTier | null {
  const levels: MembershipLevel[] = ['new', 'silver', 'bronze', 'gold', 'platinum', 'diamond', 'exclusive'];
  const currentIndex = levels.indexOf(currentLevel);
  
  if (currentIndex === -1 || currentIndex === levels.length - 1) {
    return null;
  }
  
  return MEMBERSHIP_TIERS[levels[currentIndex + 1]];
}

export function getProgressToNextLevel(totalSpentCents: number, accountAgeDays: number, patronCount: number, currentLevel: MembershipLevel): {
  spentProgress: number; // 0-100
  daysProgress: number; // 0-100
  patronsProgress: number; // 0-100
  spentNeeded: number; // in cents
  daysNeeded: number;
  patronsNeeded: number;
} {
  const nextTier = getNextTier(currentLevel);
  
  if (!nextTier) {
    return {
      spentProgress: 100,
      daysProgress: 100,
      patronsProgress: 100,
      spentNeeded: 0,
      daysNeeded: 0,
      patronsNeeded: 0
    };
  }
  
  const currentTier = MEMBERSHIP_TIERS[currentLevel];
  const spentNeeded = nextTier.minSpent - totalSpentCents;
  const daysNeeded = nextTier.minDays - accountAgeDays;
  const patronsNeeded = nextTier.minPatrons - patronCount;
  
  const spentProgress = Math.min(100, (totalSpentCents / nextTier.minSpent) * 100);
  const daysProgress = Math.min(100, (accountAgeDays / nextTier.minDays) * 100);
  const patronsProgress = Math.min(100, (patronCount / nextTier.minPatrons) * 100);
  
  return {
    spentProgress,
    daysProgress,
    patronsProgress,
    spentNeeded: Math.max(0, spentNeeded),
    daysNeeded: Math.max(0, daysNeeded),
    patronsNeeded: Math.max(0, patronsNeeded)
  };
}

export function formatCurrency(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
