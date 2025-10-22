import { useQuery } from "@tanstack/react-query";
import { Shield, User, Bell, LogOut } from "lucide-react";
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
      {/* Account Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="w-4 h-4" />
            Account
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="font-medium text-sm" data-testid="text-user-email">{user.email}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Name</p>
            <p className="font-medium text-sm" data-testid="text-user-name">
              {user.firstName} {user.lastName}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Account Type</p>
            <Badge variant="outline" className="text-xs" data-testid="badge-user-type">
              {user.userType === 'creator' ? 'Creator' : 'Regular User'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Verification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="w-4 h-4" />
            Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Verification Status</p>
              <p className="text-xs text-muted-foreground">Get verified to access more features</p>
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
        </CardContent>
      </Card>

      {/* Notifications (Placeholder) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="w-4 h-4" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground" data-testid="text-notifications-coming-soon">
            Notification preferences coming soon
          </p>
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
