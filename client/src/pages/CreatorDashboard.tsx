import { useQuery, useMutation } from "@tanstack/react-query";
import { Lock, DollarSign, Users, Image, Star, Heart, BarChart3 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import YachtingHeader from "@/components/YachtingHeader";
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

  // Fetch reviews
  const { data: reviews = [] } = useQuery<any[]>({
    queryKey: ['/api/profiles', user?.creatorProfileId, 'reviews'],
    queryFn: async () => {
      if (!user?.creatorProfileId) return [];
      const response = await fetch(`/api/profiles/${user.creatorProfileId}/reviews`);
      return response.json();
    },
    enabled: !!user?.creatorProfileId,
  });

  // Fetch favorites count
  const { data: favoritesData } = useQuery<{ count: number }>({
    queryKey: ['/api/profiles', user?.creatorProfileId, 'favorites-count'],
    queryFn: async () => {
      if (!user?.creatorProfileId) return { count: 0 };
      const response = await fetch(`/api/profiles/${user.creatorProfileId}/favorites-count`);
      return response.json();
    },
    enabled: !!user?.creatorProfileId,
  });

  if (!user) {
    return (
      <>
        <YachtingHeader />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground" data-testid="text-please-login">Please log in to view dashboard</p>
        </div>
      </>
    );
  }

  if (user.userType !== 'creator') {
    return (
      <>
        <YachtingHeader />
        <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
          <p className="text-muted-foreground" data-testid="text-not-creator">This dashboard is only for creators</p>
          <Button
            onClick={() => window.location.href = '/'}
            data-testid="button-go-home"
          >
            Go to Home
          </Button>
        </div>
      </>
    );
  }

  if (!user.creatorProfileId) {
    return (
      <>
        <YachtingHeader />
        <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
          <p className="text-muted-foreground" data-testid="text-no-profile">You don't have a creator profile yet</p>
          <p className="text-sm text-muted-foreground">Please contact support to set up your profile</p>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        <h1 className="text-2xl font-bold mb-6" data-testid="text-dashboard-title">Creator Dashboard</h1>

        <Tabs defaultValue="album" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="album" data-testid="tab-album">
              <Image className="w-4 h-4 mr-2" />
              Album
            </TabsTrigger>
            <TabsTrigger value="reviews" data-testid="tab-reviews">
              <Star className="w-4 h-4 mr-2" />
              Reviews
            </TabsTrigger>
            <TabsTrigger value="favorites" data-testid="tab-favorites">
              <Heart className="w-4 h-4 mr-2" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Album Tab */}
          <TabsContent value="album" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Photo Gallery</CardTitle>
              </CardHeader>
              <CardContent>
                {profile?.galleryImages && profile.galleryImages.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {profile.galleryImages.map((img: string, i: number) => (
                      <div key={i} className="aspect-square rounded-lg overflow-hidden bg-muted">
                        <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Image className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No photos yet</p>
                    <p className="text-sm text-muted-foreground">Upload photos to your gallery</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Reviews</span>
                  <Badge variant="secondary">{reviews.length} total</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review: any) => (
                      <div key={review.id} className="border-b pb-4 last:border-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="font-semibold">{review.rating}/5</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Star className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No reviews yet</p>
                    <p className="text-sm text-muted-foreground">Reviews will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500" />
                  Profile Favorites
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-500/10 mb-4">
                    <Heart className="w-10 h-10 text-pink-500" />
                  </div>
                  <p className="text-4xl font-bold mb-2" data-testid="text-favorites-count">
                    {favoritesData?.count || 0}
                  </p>
                  <p className="text-muted-foreground">Users favorited your profile</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-4">
            {profile && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Profile Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Total Views</p>
                        <p className="text-3xl font-bold" data-testid="text-analytics-views">
                          {profile.viewCount || 0}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Favorites</p>
                        <p className="text-3xl font-bold" data-testid="text-analytics-favorites">
                          {favoritesData?.count || 0}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Reviews</p>
                        <p className="text-3xl font-bold" data-testid="text-analytics-reviews">
                          {profile.reviewCount || 0}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Rating</p>
                        <p className="text-3xl font-bold" data-testid="text-analytics-rating">
                          {profile.rating?.toFixed(1) || '0.0'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Earnings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Total Gifts Received</span>
                        <span className="text-2xl font-bold" data-testid="text-earnings">
                          ${((user?.totalGiftsReceived || 0) / 100).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Settings Section */}
        <h2 className="text-xl font-semibold mt-8 mb-4">Profile Settings</h2>
        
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
      </div>
    </div>
  );
}
