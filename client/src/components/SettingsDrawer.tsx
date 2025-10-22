import { useQuery, useMutation } from "@tanstack/react-query";
import { Shield, User, Wallet, HelpCircle, FileText, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import MembershipBadge from "@/components/MembershipBadge";
import { calculateMembershipLevel, type MembershipLevel } from "@shared/membership";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function SettingsDrawer() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { data: user } = useQuery<any>({ 
    queryKey: ['/api/auth/user'],
    staleTime: 5 * 60 * 1000,
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/logout", "POST", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      window.location.href = "/";
    },
  });

  // Calculate membership level dynamically (for regular users based on spending ONLY)
  const membershipLevel = user && user.userType === 'regular' ? calculateMembershipLevel(user.totalSpent || 0) : 'new' as MembershipLevel;

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground" data-testid="text-please-login">Please log in to view settings</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* User Profile Header */}
      <div className="flex items-center gap-4 pb-6 border-b">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary via-pink-500 to-yellow-400 p-[2px]">
          <div className="w-full h-full rounded-full bg-background p-[2px]">
            <Avatar className="w-full h-full">
              <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'User'} />
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20">
                {user.firstName?.[0]}{user.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate" data-testid="text-user-name">
            {user.firstName} {user.lastName}
          </h3>
          <p className="text-sm text-muted-foreground truncate" data-testid="text-user-email">
            {user.email}
          </p>
          <div className="mt-2">
            {user.userType === 'creator' ? (
              <Badge 
                className="bg-gradient-to-r from-primary to-pink-500 text-white text-xs"
                data-testid="badge-user-type"
              >
                Creator Account
              </Badge>
            ) : (
              <MembershipBadge level={membershipLevel} className="text-xs" />
            )}
          </div>
        </div>
      </div>

      {/* Settings Menu Items */}
      <div className="space-y-2">
        {/* Account */}
        <Button
          variant="ghost"
          className="w-full justify-between h-auto py-3"
          onClick={() => setLocation('/account')}
          data-testid="button-account"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">Account</p>
              <p className="text-xs text-muted-foreground">Profile & preferences</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </Button>

        {/* Become a Creator / Verification */}
        <Button
          variant="ghost"
          className="w-full justify-between h-auto py-3"
          onClick={() => setLocation(user.userType === 'creator' ? '/creator/dashboard' : '/creator/signup')}
          data-testid="button-creator"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-pink-500/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-pink-500" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">
                {user.userType === 'creator' ? 'Creator Dashboard' : 'Become a Creator'}
              </p>
              <p className="text-xs text-muted-foreground">
                {user.userType === 'creator' ? 'Manage your content' : 'Start earning today'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </Button>

        {/* Wallet & Payment */}
        <Button
          variant="ghost"
          className="w-full justify-between h-auto py-3"
          onClick={() => setLocation('/wallet')}
          data-testid="button-wallet"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-yellow-500/10 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-yellow-600" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">Wallet</p>
              <p className="text-xs text-muted-foreground">Payments & earnings</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </Button>

        {/* Help & Support */}
        <Button
          variant="ghost"
          className="w-full justify-between h-auto py-3"
          onClick={() => setLocation('/support')}
          data-testid="button-support"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-500/10 flex items-center justify-center">
              <HelpCircle className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">Help & Support</p>
              <p className="text-xs text-muted-foreground">Get help</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </Button>

        {/* Privacy & Terms */}
        <Button
          variant="ghost"
          className="w-full justify-between h-auto py-3"
          onClick={() => setLocation('/privacy')}
          data-testid="button-privacy"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-purple-500/10 flex items-center justify-center">
              <FileText className="w-4 h-4 text-purple-500" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">Privacy & Terms</p>
              <p className="text-xs text-muted-foreground">Policies</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </Button>
      </div>

      {/* Logout */}
      <div className="pt-6 border-t">
        <Button
          variant="destructive"
          className="w-full"
          onClick={() => logoutMutation.mutate()}
          disabled={logoutMutation.isPending}
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          {logoutMutation.isPending ? "Logging out..." : "Log Out"}
        </Button>
      </div>
    </div>
  );
}
