import { useAuth } from "@/hooks/useAuth";
import { ChevronLeft, Wallet as WalletIcon, TrendingUp, Award, Crown, Lock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import YachtingHeader from "@/components/YachtingHeader";
import MembershipBadge from "@/components/MembershipBadge";
import { 
  MEMBERSHIP_TIERS, 
  calculateMembershipLevel, 
  getNextTier, 
  getProgressToNextLevel,
  formatCurrency,
  type MembershipLevel 
} from "@shared/membership";

export default function Wallet() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return (
      <>
        <YachtingHeader />
        <div className="min-h-screen bg-background pb-20 md:pb-0">
          <div className="container mx-auto px-4 py-6 max-w-2xl">
            <p className="text-center text-muted-foreground">Please log in to view your wallet</p>
          </div>
        </div>
      </>
    );
  }

  const totalSpent = user.totalSpent || 0;
  const patronCount = user.patronCount || 0;
  const accountAgeDays = Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24));
  const membershipLevel = calculateMembershipLevel(totalSpent, accountAgeDays, patronCount);
  
  const currentTier = MEMBERSHIP_TIERS[membershipLevel];
  const nextTier = getNextTier(membershipLevel);
  const progress = getProgressToNextLevel(totalSpent, accountAgeDays, patronCount, membershipLevel);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="mb-4"
          data-testid="button-back"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <WalletIcon className="w-6 h-6" />
          Wallet & Membership
        </h1>

        {/* Current Membership Status */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Your Membership
              </span>
              <MembershipBadge level={membershipLevel} />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
                <p className="text-2xl font-bold" data-testid="text-total-spent">
                  {formatCurrency(totalSpent)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Patrons</p>
                <p className="text-2xl font-bold flex items-center gap-1" data-testid="text-patron-count">
                  <Users className="w-5 h-5 text-primary" />
                  {patronCount}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                <p className="text-2xl font-bold" data-testid="text-account-age">
                  {accountAgeDays} days
                </p>
              </div>
            </div>

            {/* Benefits */}
            <div className="pt-4 border-t">
              <p className="text-sm font-medium mb-2">Your Benefits:</p>
              <ul className="space-y-1">
                {currentTier.benefits.map((benefit, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Next Level Progress */}
        {nextTier && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Level Up Progress
                </span>
                <MembershipBadge level={nextTier.level} />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Spending Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Spending Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {formatCurrency(totalSpent)} / {formatCurrency(nextTier.minSpent)}
                  </span>
                </div>
                <Progress value={progress.spentProgress} className="h-2" />
                {progress.spentNeeded > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Spend {formatCurrency(progress.spentNeeded)} more to reach {nextTier.name}
                  </p>
                )}
              </div>

              {/* Time Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Time Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {accountAgeDays} / {nextTier.minDays} days
                  </span>
                </div>
                <Progress value={progress.daysProgress} className="h-2" />
                {progress.daysNeeded > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {progress.daysNeeded} more days to reach {nextTier.name}
                  </p>
                )}
              </div>

              {/* Patron Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Patron Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {patronCount} / {nextTier.minPatrons} patrons
                  </span>
                </div>
                <Progress value={progress.patronsProgress} className="h-2" />
                {progress.patronsNeeded > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {progress.patronsNeeded} more {progress.patronsNeeded === 1 ? 'patron' : 'patrons'} needed to reach {nextTier.name}
                  </p>
                )}
              </div>

              {/* Requirements */}
              <div className="pt-4 border-t">
                <p className="text-sm font-medium mb-2">Requirements to unlock {nextTier.name}:</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${progress.spentProgress >= 100 ? 'bg-primary text-white' : 'bg-muted'}`}>
                      {progress.spentProgress >= 100 ? '✓' : '○'}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Spend at least {formatCurrency(nextTier.minSpent)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${progress.patronsProgress >= 100 ? 'bg-primary text-white' : 'bg-muted'}`}>
                      {progress.patronsProgress >= 100 ? '✓' : '○'}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Have at least {nextTier.minPatrons} active {nextTier.minPatrons === 1 ? 'patron' : 'patrons'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${progress.daysProgress >= 100 ? 'bg-primary text-white' : 'bg-muted'}`}>
                      {progress.daysProgress >= 100 ? '✓' : '○'}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      Be a member for at least {nextTier.minDays} days
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* All Membership Tiers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="w-5 h-5" />
              All Membership Tiers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(Object.keys(MEMBERSHIP_TIERS) as MembershipLevel[]).reverse().map((level) => {
                const tier = MEMBERSHIP_TIERS[level];
                const isCurrentLevel = level === membershipLevel;
                const isLocked = totalSpent < tier.minSpent || accountAgeDays < tier.minDays || patronCount < tier.minPatrons;

                return (
                  <div 
                    key={level}
                    className={`p-4 rounded-lg border ${isCurrentLevel ? 'border-primary bg-primary/5' : 'border-border'}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <MembershipBadge level={level} showIcon={true} />
                        {isCurrentLevel && (
                          <span className="text-xs text-primary font-medium">CURRENT</span>
                        )}
                        {isLocked && level !== 'new' && (
                          <Lock className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Requirements</p>
                        <p className="text-sm font-medium">
                          {formatCurrency(tier.minSpent)} • {tier.minPatrons}p • {tier.minDays}d
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-1 mt-3">
                      {tier.benefits.slice(0, 2).map((benefit, index) => (
                        <li key={index} className="text-xs text-muted-foreground flex items-start gap-1">
                          <span className="text-primary mt-0.5">•</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                      {tier.benefits.length > 2 && (
                        <li className="text-xs text-muted-foreground">
                          +{tier.benefits.length - 2} more benefits
                        </li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
