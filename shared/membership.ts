// Membership tier system with gifting (creators only)

export type MembershipLevel = 'new' | 'silver' | 'bronze' | 'gold' | 'platinum' | 'diamond' | 'exclusive';

export interface MembershipTier {
  level: MembershipLevel;
  name: string;
  minGiftsReceived: number; // Total gifts received in cents
  minDays: number; // Account age in days
  color: string; // Tailwind color class
  gradient: string; // Gradient for badge
  benefits: string[];
}

export const MEMBERSHIP_TIERS: Record<MembershipLevel, MembershipTier> = {
  new: {
    level: 'new',
    name: 'New Creator',
    minGiftsReceived: 0,
    minDays: 0,
    color: 'text-gray-400',
    gradient: 'from-gray-400 to-gray-500',
    benefits: [
      'Create your profile',
      'Receive gifts from fans',
      'Basic creator dashboard'
    ]
  },
  silver: {
    level: 'silver',
    name: 'Silver',
    minGiftsReceived: 5000, // $50 in gifts
    minDays: 7,
    color: 'text-slate-400',
    gradient: 'from-slate-300 to-slate-500',
    benefits: [
      'Priority support',
      'Featured in category',
      'Verified creator badge',
      'Custom profile themes'
    ]
  },
  bronze: {
    level: 'bronze',
    name: 'Bronze',
    minGiftsReceived: 15000, // $150 in gifts
    minDays: 14,
    color: 'text-amber-600',
    gradient: 'from-amber-600 to-amber-700',
    benefits: [
      'All Silver benefits',
      'Advanced analytics',
      'Priority in search results',
      'Exclusive creator tools'
    ]
  },
  gold: {
    level: 'gold',
    name: 'Gold',
    minGiftsReceived: 50000, // $500 in gifts
    minDays: 30,
    color: 'text-yellow-500',
    gradient: 'from-yellow-400 to-yellow-600',
    benefits: [
      'All Bronze benefits',
      'Top featured placement',
      'Custom branding options',
      'Dedicated account manager'
    ]
  },
  platinum: {
    level: 'platinum',
    name: 'Platinum',
    minGiftsReceived: 100000, // $1000 in gifts
    minDays: 90,
    color: 'text-cyan-400',
    gradient: 'from-cyan-300 to-cyan-600',
    benefits: [
      'All Gold benefits',
      'VIP support (24/7)',
      'Promotional opportunities',
      'Early access to new features',
      'Concierge service'
    ]
  },
  diamond: {
    level: 'diamond',
    name: 'Diamond',
    minGiftsReceived: 250000, // $2500 in gifts
    minDays: 180,
    color: 'text-purple-400',
    gradient: 'from-purple-400 via-pink-400 to-purple-600',
    benefits: [
      'All Platinum benefits',
      'Personal account manager',
      'Exclusive events access',
      'Premium partner status',
      'Custom profile features'
    ]
  },
  exclusive: {
    level: 'exclusive',
    name: 'Exclusive',
    minGiftsReceived: 500000, // $5000 in gifts
    minDays: 365,
    color: 'text-pink-500',
    gradient: 'from-pink-500 via-rose-500 to-purple-600',
    benefits: [
      'All Diamond benefits',
      'Lifetime VIP status',
      'Elite networking events',
      'Dedicated concierge team',
      'Platform revenue share (5%)',
      'Custom feature requests'
    ]
  }
};

// Calculate membership level based on gifts received (creators only)
export function calculateMembershipLevel(totalGiftsReceivedCents: number, accountAgeDays: number): MembershipLevel {
  const levels: MembershipLevel[] = ['exclusive', 'diamond', 'platinum', 'gold', 'bronze', 'silver', 'new'];
  
  for (const level of levels) {
    const tier = MEMBERSHIP_TIERS[level];
    if (totalGiftsReceivedCents >= tier.minGiftsReceived && accountAgeDays >= tier.minDays) {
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

export function getProgressToNextLevel(totalGiftsReceivedCents: number, accountAgeDays: number, currentLevel: MembershipLevel): {
  giftsProgress: number; // 0-100
  daysProgress: number; // 0-100
  giftsNeeded: number; // in cents
  daysNeeded: number;
} {
  const nextTier = getNextTier(currentLevel);
  
  if (!nextTier) {
    return {
      giftsProgress: 100,
      daysProgress: 100,
      giftsNeeded: 0,
      daysNeeded: 0
    };
  }
  
  const currentTier = MEMBERSHIP_TIERS[currentLevel];
  const giftsNeeded = nextTier.minGiftsReceived - totalGiftsReceivedCents;
  const daysNeeded = nextTier.minDays - accountAgeDays;
  
  const giftsProgress = Math.min(100, (totalGiftsReceivedCents / nextTier.minGiftsReceived) * 100);
  const daysProgress = Math.min(100, (accountAgeDays / nextTier.minDays) * 100);
  
  return {
    giftsProgress,
    daysProgress,
    giftsNeeded: Math.max(0, giftsNeeded),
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
  icon: string;
  amount: number; // in cents
  description: string;
}

export const GIFT_TYPES: GiftType[] = [
  {
    id: 'rose',
    name: 'Rose',
    icon: '🌹',
    amount: 100, // $1
    description: 'Show your appreciation'
  },
  {
    id: 'champagne',
    name: 'Champagne',
    icon: '🍾',
    amount: 500, // $5
    description: 'Celebrate in style'
  },
  {
    id: 'diamond',
    name: 'Diamond',
    icon: '💎',
    amount: 2500, // $25
    description: 'A precious gift'
  },
  {
    id: 'yacht',
    name: 'Yacht',
    icon: '🛥️',
    amount: 10000, // $100
    description: 'The ultimate luxury'
  }
];
