import { useQuery } from "@tanstack/react-query";
import { Settings as SettingsIcon, Shield, User, Bell, ArrowLeft } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import YachtingHeader from "@/components/YachtingHeader";

export default function Settings() {
  const { data: user } = useQuery<any>({ queryKey: ['/api/auth/user'] });
  const { data: verificationRequest } = useQuery<any>({
    queryKey: ['/api/verification/status'],
    enabled: !!user,
  });

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground" data-testid="text-please-login">Please log in to view settings</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="mb-4"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2" data-testid="text-settings-title">
          <SettingsIcon className="w-6 h-6" />
          Settings
        </h1>

        {/* Account Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium" data-testid="text-user-email">{user.email}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium" data-testid="text-user-name">
                {user.firstName} {user.lastName}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Account Type</p>
              <Badge variant="outline" data-testid="badge-user-type">
                {user.userType === 'creator' ? 'Creator' : 'Regular User'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Verification Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Verification Status</p>
                <p className="text-sm text-muted-foreground">Get verified to access more features</p>
              </div>
              {user.isVerified ? (
                <Badge variant="default" data-testid="badge-verified">
                  Verified
                </Badge>
              ) : verificationRequest ? (
                <Badge variant="secondary" data-testid="badge-verification-status">
                  {verificationRequest.status === 'pending' && 'Pending Review'}
                  {verificationRequest.status === 'rejected' && 'Rejected'}
                </Badge>
              ) : (
                <Badge variant="outline" data-testid="badge-not-verified">
                  Not Verified
                </Badge>
              )}
            </div>

            {!user.isVerified && !verificationRequest && (
              <Button
                onClick={() => window.location.href = '/verify'}
                data-testid="button-request-verification"
              >
                Request Verification
              </Button>
            )}

            {verificationRequest?.status === 'rejected' && (
              <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20">
                <p className="text-sm font-medium text-destructive">Verification Rejected</p>
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-rejection-reason">
                  {verificationRequest.rejectionReason}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Notifications (Placeholder) */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground" data-testid="text-notifications-coming-soon">
              Notification preferences coming soon
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
