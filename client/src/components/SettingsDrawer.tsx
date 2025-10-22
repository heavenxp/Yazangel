import { useQuery } from "@tanstack/react-query";
import { Shield, User, Wallet, HelpCircle, FileText, LogOut, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SettingsDrawer() {
  const { data: user } = useQuery<any>({ 
    queryKey: ['/api/auth/user'],
    staleTime: 5 * 60 * 1000,
  });
  const { data: verificationRequest } = useQuery<any>({
    queryKey: ['/api/verification/status'],
    enabled: !!user,
    staleTime: 5 * 60 * 1000,
  });

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground" data-testid="text-please-login">Please log in to view settings</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Account Settings - Clickable */}
      <Card 
        className="cursor-pointer hover-elevate active-elevate-2 transition-all"
        onClick={() => window.location.href = '/account'}
        data-testid="card-account"
      >
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-base">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Account
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-medium text-sm truncate max-w-[200px]" data-testid="text-user-email">{user.email}</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Name</p>
            <p className="font-medium text-sm" data-testid="text-user-name">
              {user.firstName} {user.lastName}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Become a Creator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="w-4 h-4" />
            Become a Creator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {user.userType === 'creator' ? (
            <>
              <p className="text-sm text-muted-foreground">
                You are already a creator account
              </p>
              
              {/* Verification Status for Creators */}
              <div className="pt-2 border-t">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-medium text-sm">Verification Status</p>
                    <p className="text-xs text-muted-foreground">Get verified to unlock premium features</p>
                  </div>
                  {user.isVerified ? (
                    <Badge variant="default" className="text-xs" data-testid="badge-verified">
                      Verified
                    </Badge>
                  ) : verificationRequest ? (
                    <Badge variant="secondary" className="text-xs" data-testid="badge-verification-status">
                      {verificationRequest.status === 'pending' && 'Pending Review'}
                      {verificationRequest.status === 'rejected' && 'Rejected'}
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs" data-testid="badge-not-verified">
                      Not Verified
                    </Badge>
                  )}
                </div>

                {!user.isVerified && !verificationRequest && (
                  <Button
                    onClick={() => window.location.href = '/verify'}
                    size="sm"
                    className="w-full"
                    data-testid="button-request-verification"
                  >
                    Request Verification
                  </Button>
                )}

                {verificationRequest?.status === 'rejected' && (
                  <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20">
                    <p className="text-sm font-medium text-destructive">Verification Rejected</p>
                    <p className="text-xs text-muted-foreground mt-1" data-testid="text-rejection-reason">
                      {verificationRequest.rejectionReason}
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-3">
                Create a creator profile and start earning
              </p>
              <Button
                className="w-full bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
                onClick={() => window.location.href = '/creator/signup'}
                data-testid="button-become-creator"
              >
                Become a Creator
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Wallet & Payment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Wallet className="w-4 h-4" />
            Wallet & Payment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-3" data-testid="text-wallet-coming-soon">
            Manage your payment methods and earnings
          </p>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.location.href = '/wallet'}
            data-testid="button-wallet"
          >
            View Wallet
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Help & Support */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <HelpCircle className="w-4 h-4" />
            Help & Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground mb-3">
            Get help with your account or report an issue
          </p>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.location.href = '/support'}
            data-testid="button-support"
          >
            Contact Support
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>

      {/* Privacy & Terms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText className="w-4 h-4" />
            Privacy & Terms
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-between"
            onClick={() => window.location.href = '/privacy'}
            data-testid="button-privacy"
          >
            Privacy Policy
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-between"
            onClick={() => window.location.href = '/terms'}
            data-testid="button-terms"
          >
            Terms of Service
            <ChevronRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Logout */}
      <div className="border-t pt-6">
        <Button
          variant="destructive"
          className="w-full"
          onClick={() => window.location.href = '/api/logout'}
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  );
}
