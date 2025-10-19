import { useQuery, useMutation } from "@tanstack/react-query";
import { Lock, DollarSign, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Profile } from "@shared/schema";

export default function CreatorDashboard() {
  const { toast } = useToast();
  const { data: user } = useQuery<any>({ queryKey: ['/api/auth/user'] });
  const [blurLockType, setBlurLockType] = useState<string>('none');
  const [unlockPrice, setUnlockPrice] = useState<string>('');

  const { data: profile } = useQuery<Profile>({
    queryKey: ['/api/profiles', user?.creatorProfileId],
    queryFn: async () => {
      if (!user?.creatorProfileId) return null;
      const response = await fetch(`/api/profiles/${user.creatorProfileId}`);
      return response.json();
    },
    enabled: !!user?.creatorProfileId,
  });

  // Initialize form values when profile loads
  useState(() => {
    if (profile) {
      setBlurLockType(profile.blurLockType || 'none');
      setUnlockPrice(profile.unlockPrice?.toString() || '');
    }
  });

  const updateBlurLockMutation = useMutation({
    mutationFn: async (data: { blurLockType: string; unlockPrice?: number }) => {
      return apiRequest('POST', '/api/creator/profile/blur-lock', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/profiles', user?.creatorProfileId] });
      toast({
        title: "Settings updated",
        description: "Your blur lock settings have been saved",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update blur lock settings",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    const data: any = { blurLockType };
    if (blurLockType === 'price') {
      const price = parseInt(unlockPrice);
      if (!price || price < 1) {
        toast({
          title: "Invalid price",
          description: "Please enter a valid price (minimum $1)",
          variant: "destructive",
        });
        return;
      }
      data.unlockPrice = price;
    }
    updateBlurLockMutation.mutate(data);
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground" data-testid="text-please-login">Please log in to view dashboard</p>
      </div>
    );
  }

  if (user.userType !== 'creator') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
        <p className="text-muted-foreground" data-testid="text-not-creator">This dashboard is only for creators</p>
        <Button
          onClick={() => window.location.href = '/'}
          data-testid="button-go-home"
        >
          Go to Home
        </Button>
      </div>
    );
  }

  if (!user.creatorProfileId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
        <p className="text-muted-foreground" data-testid="text-no-profile">You don't have a creator profile yet</p>
        <p className="text-sm text-muted-foreground">Please contact support to set up your profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <h1 className="text-2xl font-bold mb-6" data-testid="text-dashboard-title">Creator Dashboard</h1>

        {/* Profile Blur Lock Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Profile Picture Blur Lock
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Control who can see your profile pictures without blur
            </p>

            <RadioGroup value={blurLockType} onValueChange={setBlurLockType}>
              <div className="flex items-center space-x-2 p-3 rounded-md hover-elevate">
                <RadioGroupItem value="none" id="none" data-testid="radio-blur-none" />
                <Label htmlFor="none" className="flex-1 cursor-pointer">
                  <div className="font-medium">No Blur</div>
                  <div className="text-sm text-muted-foreground">Everyone can see your pictures clearly</div>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 rounded-md hover-elevate">
                <RadioGroupItem value="everyone" id="everyone" data-testid="radio-blur-everyone" />
                <Label htmlFor="everyone" className="flex-1 cursor-pointer">
                  <div className="font-medium">Blur for Everyone</div>
                  <div className="text-sm text-muted-foreground">All users see blurred pictures (unlock not available)</div>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 rounded-md hover-elevate">
                <RadioGroupItem value="price" id="price" data-testid="radio-blur-price" />
                <Label htmlFor="price" className="flex-1 cursor-pointer">
                  <div className="font-medium">Unlock with Price</div>
                  <div className="text-sm text-muted-foreground">Users can pay to unlock your pictures</div>
                </Label>
              </div>
            </RadioGroup>

            {blurLockType === 'price' && (
              <div className="space-y-2 pl-6 border-l-2 border-primary">
                <Label htmlFor="price-input">Unlock Price (USD)</Label>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="price-input"
                    type="number"
                    min="1"
                    value={unlockPrice}
                    onChange={(e) => setUnlockPrice(e.target.value)}
                    placeholder="Enter price"
                    className="max-w-xs"
                    data-testid="input-unlock-price"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Minimum: $1</p>
              </div>
            )}

            <Button
              onClick={handleSave}
              disabled={updateBlurLockMutation.isPending}
              className="w-full sm:w-auto"
              data-testid="button-save-blur-settings"
            >
              {updateBlurLockMutation.isPending ? 'Saving...' : 'Save Settings'}
            </Button>
          </CardContent>
        </Card>

        {/* Stats Card */}
        {profile && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Profile Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-2xl font-bold" data-testid="text-view-count">{profile.viewCount || 0}</p>
                  <p className="text-sm text-muted-foreground">Views</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold" data-testid="text-review-count">{profile.reviewCount || 0}</p>
                  <p className="text-sm text-muted-foreground">Reviews</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold" data-testid="text-rating">{profile.rating?.toFixed(1) || '0.0'}</p>
                  <p className="text-sm text-muted-foreground">Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
