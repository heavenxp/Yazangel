// Membership tier system for regular users based on gift spending

export type MembershipLevel = 'new' | 'silver' | 'bronze' | 'gold' | 'platinum' | 'diamond' | 'exclusive' | 'legendary';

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
    gradient: 'from-black via-gray-900 to-black',
    benefits: [
      '0% gift discount'
    ]
  },
  silver: {
    level: 'silver',
    name: 'Silver',
    minSpent: 5000, // $50 spent on gifts
    minDays: 7,
    color: 'text-slate-400',
    gradient: 'from-slate-300 via-gray-400 to-slate-500',
    benefits: [
      '5% gift discount'
    ]
  },
  bronze: {
    level: 'bronze',
    name: 'Bronze',
    minSpent: 15000, // $150 spent on gifts
    minDays: 14,
    color: 'text-amber-600',
    gradient: 'from-amber-700 via-orange-600 to-amber-800',
    benefits: [
      '10% gift discount'
    ]
  },
  gold: {
    level: 'gold',
    name: 'Gold',
    minSpent: 50000, // $500 spent on gifts
    minDays: 30,
    color: 'text-yellow-500',
    gradient: 'from-yellow-500 via-amber-400 to-yellow-600',
    benefits: [
      '15% gift discount'
    ]
  },
  platinum: {
    level: 'platinum',
    name: 'Platinum',
    minSpent: 100000, // $1000 spent on gifts
    minDays: 90,
    color: 'text-cyan-400',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    benefits: [
      '20% gift discount'
    ]
  },
  diamond: {
    level: 'diamond',
    name: 'Diamond',
    minSpent: 250000, // $2500 spent on gifts
    minDays: 180,
    color: 'text-purple-400',
    gradient: 'from-purple-500 via-fuchsia-500 to-pink-600',
    benefits: [
      '25% gift discount'
    ]
  },
  exclusive: {
    level: 'exclusive',
    name: 'Exclusive',
    minSpent: 500000, // $5000 spent on gifts
    minDays: 365,
    color: 'text-pink-500',
    gradient: 'from-rose-500 via-red-500 to-orange-600',
    benefits: [
      '30% gift discount'
    ]
  },
  legendary: {
    level: 'legendary',
    name: 'Legendary',
    minSpent: 1000000, // $10000 spent on gifts
    minDays: 0,
    color: 'text-amber-500',
    gradient: 'from-amber-500 via-yellow-300 to-amber-600',
    benefits: [
      '40% gift discount'
    ]
  }
};

// Calculate membership level based on total spent on gifts ONLY (regular users only)
export function calculateMembershipLevel(totalSpentCents: number): MembershipLevel {
  const levels: MembershipLevel[] = ['legendary', 'exclusive', 'diamond', 'platinum', 'gold', 'bronze', 'silver', 'new'];
  
  for (const level of levels) {
    const tier = MEMBERSHIP_TIERS[level];
    if (totalSpentCents >= tier.minSpent) {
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

export function getProgressToNextLevel(totalSpentCents: number, currentLevel: MembershipLevel): {
  spentProgress: number; // 0-100
  spentNeeded: number; // in cents
} {
  const nextTier = getNextTier(currentLevel);
  
  if (!nextTier) {
    return {
      spentProgress: 100,
      spentNeeded: 0
    };
  }
  
  const spentNeeded = nextTier.minSpent - totalSpentCents;
  const spentProgress = Math.min(100, (totalSpentCents / nextTier.minSpent) * 100);
  
  return {
    spentProgress,
    spentNeeded: Math.max(0, spentNeeded)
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
