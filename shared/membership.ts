// Membership tier system for regular users based on gift spending

export type MembershipLevel = 'new' | 'silver' | 'bronze' | 'gold' | 'platinum' | 'diamond' | 'exclusive';

export interface MembershipTier {
  level: MembershipLevel;
  name: string;
  minSpent: number; // Total spent on gifts in cents
  minDays: number; // Account age in days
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
    gradient: 'from-gray-500 via-gray-600 to-gray-700',
    benefits: [
      'Browse all profiles',
      'Send gifts to creators',
      'Save favorites'
    ]
  },
  silver: {
    level: 'silver',
    name: 'Silver',
    minSpent: 5000, // $50 spent on gifts
    minDays: 7,
    color: 'text-slate-400',
    gradient: 'from-slate-400 via-slate-500 to-slate-600',
    benefits: [
      'Priority support',
      'Special profile badge',
      'Exclusive gift options',
      'Enhanced messaging'
    ]
  },
  bronze: {
    level: 'bronze',
    name: 'Bronze',
    minSpent: 15000, // $150 spent on gifts
    minDays: 14,
    color: 'text-amber-600',
    gradient: 'from-orange-500 via-amber-600 to-orange-700',
    benefits: [
      'All Silver benefits',
      'Priority in creator feeds',
      'Custom profile themes',
      'Advanced search filters'
    ]
  },
  gold: {
    level: 'gold',
    name: 'Gold',
    minSpent: 50000, // $500 spent on gifts
    minDays: 30,
    color: 'text-yellow-500',
    gradient: 'from-yellow-400 via-yellow-500 to-orange-500',
    benefits: [
      'All Bronze benefits',
      'VIP badge on profile',
      'Exclusive creator access',
      'Premium gift animations'
    ]
  },
  platinum: {
    level: 'platinum',
    name: 'Platinum',
    minSpent: 100000, // $1000 spent on gifts
    minDays: 90,
    color: 'text-cyan-400',
    gradient: 'from-sky-400 via-cyan-500 to-blue-600',
    benefits: [
      'All Gold benefits',
      'VIP support (24/7)',
      'Early feature access',
      'Concierge service',
      'Special gift discounts'
    ]
  },
  diamond: {
    level: 'diamond',
    name: 'Diamond',
    minSpent: 250000, // $2500 spent on gifts
    minDays: 180,
    color: 'text-purple-400',
    gradient: 'from-violet-500 via-purple-600 to-fuchsia-600',
    benefits: [
      'All Platinum benefits',
      'Personal account manager',
      'Exclusive events access',
      'Premium partner status',
      'Custom gift options'
    ]
  },
  exclusive: {
    level: 'exclusive',
    name: 'Exclusive',
    minSpent: 500000, // $5000 spent on gifts
    minDays: 365,
    color: 'text-pink-500',
    gradient: 'from-pink-600 via-rose-600 to-red-600',
    benefits: [
      'All Diamond benefits',
      'Lifetime VIP status',
      'Elite networking events',
      'Dedicated concierge team',
      'Platform perks & rewards',
      'Custom feature requests'
    ]
  }
};

// Calculate membership level based on total spent on gifts (regular users only)
export function calculateMembershipLevel(totalSpentCents: number, accountAgeDays: number): MembershipLevel {
  const levels: MembershipLevel[] = ['exclusive', 'diamond', 'platinum', 'gold', 'bronze', 'silver', 'new'];
  
  for (const level of levels) {
    const tier = MEMBERSHIP_TIERS[level];
    if (totalSpentCents >= tier.minSpent && accountAgeDays >= tier.minDays) {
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

// Gift type definitions
export interface GiftType {
  id: string;
  name: string;
  icon: string; // lucide-react icon name
  amount: number; // in cents
  description: string;
}

export const GIFT_TYPES: GiftType[] = [
  {
    id: 'rose',
    name: 'Rose',
    icon: 'Flower2',
    amount: 100, // $1
    description: 'Show your appreciation'
  },
  {
    id: 'champagne',
    name: 'Champagne',
    icon: 'Wine',
    amount: 500, // $5
    description: 'Celebrate in style'
  },
  {
    id: 'diamond',
    name: 'Diamond',
    icon: 'Diamond',
    amount: 2500, // $25
    description: 'A precious gift'
  },
  {
    id: 'yacht',
    name: 'Yacht',
    icon: 'Ship',
    amount: 10000, // $100
    description: 'The ultimate luxury'
  }
];
