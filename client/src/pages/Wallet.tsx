import { useAuth } from "@/hooks/useAuth";
import { ChevronLeft, Wallet as WalletIcon, TrendingUp, Award, Crown, Lock, Users, CreditCard } from "lucide-react";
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
import { useLocation } from "wouter";

export default function Wallet() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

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
  const membershipLevel = calculateMembershipLevel(totalSpent);
  
  const currentTier = MEMBERSHIP_TIERS[membershipLevel];
  const nextTier = getNextTier(membershipLevel);
  const progress = getProgressToNextLevel(totalSpent, membershipLevel);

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
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Gift Balance</p>
                <p className="text-2xl font-bold" data-testid="text-total-spent">
                  {formatCurrency(totalSpent)}
                </p>
              </div>
              <Button 
                onClick={() => setLocation('/payment')} 
                variant="outline"
                size="sm"
                data-testid="button-manage-payment"
              >
                <CreditCard className="w-3.5 h-3.5 mr-2" />
                Manage Payment
              </Button>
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
              {/* Gift Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Progress to {nextTier.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {formatCurrency(totalSpent)} / {formatCurrency(nextTier.minSpent)}
                  </span>
                </div>
                <Progress value={progress.spentProgress} className="h-2" />
                {progress.spentNeeded > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Gift {formatCurrency(progress.spentNeeded)} more to unlock {nextTier.name}
                  </p>
                )}
              </div>

              {/* Next Tier Benefits */}
              <div className="pt-4 border-t">
                <p className="text-sm font-medium mb-2">Unlock:</p>
                <p className="text-lg font-bold text-primary">
                  {nextTier.benefits[0]}
                </p>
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
              {(Object.keys(MEMBERSHIP_TIERS) as MembershipLevel[]).map((level) => {
                const tier = MEMBERSHIP_TIERS[level];
                const isCurrentLevel = level === membershipLevel;
                const isLocked = totalSpent < tier.minSpent;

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
                        <p className="text-xs text-muted-foreground">Gift</p>
                        <p className="text-sm font-medium">
                          {formatCurrency(tier.minSpent)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm font-medium text-primary">
                        {tier.benefits[0]}
                      </p>
                    </div>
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
