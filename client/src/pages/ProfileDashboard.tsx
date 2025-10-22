import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import YachtingHeader from "@/components/YachtingHeader";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import MembershipBadge from "@/components/MembershipBadge";
import { ObjectUploader } from "@/components/ObjectUploader";
import { ProfileEditor } from "@/components/ProfileEditor";
import type { Profile, User } from "@shared/schema";
import { calculateMembershipLevel, type MembershipLevel } from "@shared/membership";
import { Heart, Settings, MapPin, Link as LinkIcon, Instagram as InstagramIcon, Image, Star, BarChart3, Users, TrendingUp, DollarSign, Calendar, Plus, Trash2, ArrowLeft } from "lucide-react";
import { SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs as SubTabs, TabsList as SubTabsList, TabsTrigger as SubTabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Link, useLocation } from "wouter";

export default function ProfileDashboard() {
  const { isAuthenticated, user } = useAuth();
  const [showFavoritesModal, setShowFavoritesModal] = useState(false);
  const [showFollowingModal, setShowFollowingModal] = useState(false);
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [analyticsTimeFilter, setAnalyticsTimeFilter] = useState<'7d' | '30d' | 'all'>('30d');
  
  // Calculate membership level dynamically (for regular users based on spending ONLY)
  const membershipLevel = user && user.userType === 'regular' ? calculateMembershipLevel(user.totalSpent || 0) : 'new' as MembershipLevel;

  // For regular users: fetch their favorites (profiles they favorited)
  const { data: favorites = [], isLoading: favoritesLoading } = useQuery<Profile[]>({
    queryKey: ['/api/favorites'],
    enabled: isAuthenticated && user?.userType === 'regular',
    staleTime: 2 * 60 * 1000,
  });

  // For creators: fetch their fans (users who favorited them)
  const { data: fans = [], isLoading: fansLoading } = useQuery<User[]>({
    queryKey: ['/api/profiles', user?.creatorProfileId, 'fans'],
    enabled: user?.userType === 'creator' && !!user?.creatorProfileId,
    staleTime: 2 * 60 * 1000,
  });

  // Fetch creator profile data if user is a creator
  const { data: creatorProfile } = useQuery<any>({
    queryKey: ['/api/profiles', user?.creatorProfileId],
    enabled: user?.userType === 'creator' && !!user?.creatorProfileId,
  });

  // Fetch reviews for creator
  const { data: reviews = [] } = useQuery<any[]>({
    queryKey: ['/api/profiles', user?.creatorProfileId, 'reviews'],
    enabled: user?.userType === 'creator' && !!user?.creatorProfileId,
  });

  // Fetch favorites count for creator
  const { data: favoritesCountData } = useQuery<{ count: number }>({
    queryKey: ['/api/profiles', user?.creatorProfileId, 'favorites-count'],
    enabled: user?.userType === 'creator' && !!user?.creatorProfileId,
  });

  // Fetch gifts received by creator for analytics
  const { data: giftsReceived = [] } = useQuery<any[]>({
    queryKey: ['/api/gifts/received'],
    enabled: user?.userType === 'creator',
    staleTime: 2 * 60 * 1000,
  });

  // Fetch profile photos for creator
  const { data: profilePhotos = [] } = useQuery<any[]>({
    queryKey: ['/api/photos', creatorProfile?.id],
    enabled: user?.userType === 'creator' && !!creatorProfile?.id,
  });
  
  // Fetch real analytics data for creator
  const { data: analyticsData, isLoading: analyticsLoading, isError: analyticsError } = useQuery<any>({
    queryKey: ['/api/analytics', creatorProfile?.id, analyticsTimeFilter],
    queryFn: async () => {
      const res = await fetch(`/api/analytics/${creatorProfile?.id}?period=${analyticsTimeFilter}`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch analytics');
      return res.json();
    },
    enabled: user?.userType === 'creator' && !!creatorProfile?.id,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
  
  const { toast } = useToast();

  if (!isAuthenticated || !user) {
    return (
      <>
        <YachtingHeader />
        <div className="min-h-screen bg-background">
          <div className="max-w-4xl mx-auto px-4 py-16">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3">Login Required</h1>
              <p className="text-muted-foreground mb-6">
                Please log in to view your profile
              </p>
              <Button 
                onClick={() => window.location.href = "/api/login"}
                className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
                data-testid="button-login"
              >
                Log In
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <div className="px-4 md:px-6 pt-4">
          <Button
            variant="ghost"
            onClick={() => window.history.back()}
            className="mb-2"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
        
        {/* Cover Photo */}
        <div className="relative w-full h-48 md:h-64 bg-gradient-to-br from-primary/20 via-pink-500/20 to-yellow-400/20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80"></div>
        </div>

        {/* Profile Info Section */}
        <div className="px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 -mt-16 md:-mt-20 pb-4 border-b">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-4 flex-1">
              {/* Profile Picture */}
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-primary via-pink-500 to-yellow-400 p-[3px]">
                  <div className="w-full h-full rounded-full bg-background p-[3px]">
                    <Avatar className="w-full h-full">
                      <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'Profile'} />
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20 text-3xl">
                        {user.firstName?.[0]}{user.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>

            {/* Name and Stats */}
            <div className="flex-1 pb-4 md:pb-0">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-user-name">
                  {user.firstName} {user.lastName}
                </h1>
                <div className="flex gap-2">
                  {user.userType === 'creator' ? (
                    <Badge 
                      className="bg-gradient-to-r from-primary to-pink-500 text-white"
                      data-testid="badge-user-type"
                    >
                      Creator
                    </Badge>
                  ) : (
                    <MembershipBadge level={membershipLevel} />
                  )}
                </div>
              </div>

              <div className="flex gap-6 text-sm mb-3">
                <button
                  onClick={() => setShowFavoritesModal(true)}
                  className="hover-elevate rounded-md px-2 py-1 transition-colors"
                  data-testid="button-show-favorites"
                >
                  <span className="font-bold">{user.userType === 'creator' ? (favoritesCountData?.count || 0) : favorites.length}</span>
                  <span className="text-muted-foreground ml-1">Favorites</span>
                </button>
                <button
                  onClick={() => setShowFollowingModal(true)}
                  className="hover-elevate rounded-md px-2 py-1 transition-colors"
                  data-testid="button-show-following"
                >
                  <span className="font-bold">0</span>
                  <span className="text-muted-foreground ml-1">Following</span>
                </button>
                <button
                  onClick={() => setShowFollowersModal(true)}
                  className="hover-elevate rounded-md px-2 py-1 transition-colors"
                  data-testid="button-show-followers"
                >
                  <span className="font-bold">0</span>
                  <span className="text-muted-foreground ml-1">Followers</span>
                </button>
              </div>

              {/* Bio */}
              {user.bio && (
                <p className="text-sm text-muted-foreground mb-2" data-testid="text-user-bio">
                  {user.bio}
                </p>
              )}

              {/* Location & Links */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.website && (
                  <a 
                    href={user.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    <LinkIcon className="w-4 h-4" />
                    <span className="hover:underline">Website</span>
                  </a>
                )}
                {user.instagram && (
                  <a 
                    href={`https://instagram.com/${user.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span className="hover:underline">@{user.instagram}</span>
                  </a>
                )}
                {user.twitter && (
                  <a 
                    href={`https://twitter.com/${user.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-primary transition-colors"
                  >
                    <SiX className="w-4 h-4" />
                    <span className="hover:underline">@{user.twitter}</span>
                  </a>
                )}
              </div>
            </div>
            </div>

            {/* Action Buttons */}
            <div className="self-end md:mb-4 flex gap-2">
              {user.userType === 'creator' && creatorProfile && (
                <ProfileEditor profile={creatorProfile} />
              )}
              <Link href="/settings">
                <Button
                  variant="outline"
                  data-testid="button-settings"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue={user.userType === 'creator' ? 'album' : 'favorites'} className="w-full mt-6">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              {user.userType === 'creator' ? (
                <>
                  <TabsTrigger 
                    value="album" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-album"
                  >
                    <Image className="w-4 h-4 mr-2" />
                    Album
                  </TabsTrigger>
                  <TabsTrigger 
                    value="reviews" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-reviews"
                  >
                    <Star className="w-4 h-4 mr-2" />
                    Reviews
                  </TabsTrigger>
                  <TabsTrigger 
                    value="fans" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-fans"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Fans
                  </TabsTrigger>
                  <TabsTrigger 
                    value="analytics" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-analytics"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </TabsTrigger>
                </>
              ) : (
                <>
                  <TabsTrigger 
                    value="favorites" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-favorites"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Favorites
                  </TabsTrigger>
                  <TabsTrigger 
                    value="posts" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-posts"
                  >
                    Posts
                  </TabsTrigger>
                  <TabsTrigger 
                    value="media" 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    data-testid="tab-media"
                  >
                    Media
                  </TabsTrigger>
                </>
              )}
            </TabsList>

            {/* Album Tab - Creator Only */}
            {user.userType === 'creator' && (
              <TabsContent value="album" className="mt-6">
                <div className="space-y-6">
                  {/* Upload Button */}
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Photo Gallery</h3>
                    <ObjectUploader
                      maxNumberOfFiles={1}
                      maxFileSize={10485760}
                      onGetUploadParameters={async () => {
                        const res = await fetch('/api/objects/upload', {
                          method: 'POST',
                          credentials: 'include',
                        });
                        const data = await res.json();
                        return {
                          method: 'PUT' as const,
                          url: data.uploadURL,
                        };
                      }}
                      onComplete={async (result) => {
                        if (result.successful.length > 0) {
                          const uploadedFile = result.successful[0];
                          await apiRequest('/api/photos', {
                            method: 'POST',
                            body: JSON.stringify({
                              profileId: creatorProfile?.id,
                              photoURL: uploadedFile.uploadURL,
                            }),
                          });
                          queryClient.invalidateQueries({ queryKey: ['/api/photos', creatorProfile?.id] });
                          toast({
                            title: "Success",
                            description: "Photo uploaded successfully!",
                          });
                        }
                      }}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Upload Photo
                    </ObjectUploader>
                  </div>

                  {/* Photos Grid */}
                  {profilePhotos.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {profilePhotos.map((photo: any) => (
                        <div key={photo.id} className="relative group aspect-square rounded-lg overflow-hidden bg-muted">
                          <img 
                            src={photo.url} 
                            alt={`Gallery ${photo.id}`} 
                            className="w-full h-full object-cover" 
                            data-testid={`img-photo-${photo.id}`}
                          />
                          {/* Primary Photo Badge */}
                          {photo.isPrimary && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-primary text-primary-foreground gap-1" data-testid={`badge-primary-${photo.id}`}>
                                <Star className="w-3 h-3 fill-current" />
                                Primary
                              </Badge>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={async () => {
                                try {
                                  await apiRequest(`/api/photos/${photo.id}/set-primary`, {
                                    method: 'POST',
                                  });
                                  queryClient.invalidateQueries({ queryKey: ['/api/photos', creatorProfile?.id] });
                                  queryClient.invalidateQueries({ queryKey: ['/api/profiles', creatorProfile?.id] });
                                  toast({
                                    title: "Success",
                                    description: "Primary photo updated!",
                                  });
                                } catch (error) {
                                  toast({
                                    title: "Error",
                                    description: "Failed to update primary photo",
                                    variant: "destructive",
                                  });
                                }
                              }}
                              data-testid={`button-set-primary-${photo.id}`}
                            >
                              <Star className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={async () => {
                                if (confirm('Delete this photo?')) {
                                  try {
                                    await apiRequest(`/api/photos/${photo.id}`, {
                                      method: 'DELETE',
                                    });
                                    queryClient.invalidateQueries({ queryKey: ['/api/photos', creatorProfile?.id] });
                                    queryClient.invalidateQueries({ queryKey: ['/api/profiles', creatorProfile?.id] });
                                    toast({
                                      title: "Success",
                                      description: "Photo deleted!",
                                    });
                                  } catch (error) {
                                    toast({
                                      title: "Error",
                                      description: "Failed to delete photo",
                                      variant: "destructive",
                                    });
                                  }
                                }
                              }}
                              data-testid={`button-delete-photo-${photo.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 px-4 border rounded-lg">
                      <Image className="w-16 h-16 mx-auto text-muted-foreground mb-3" />
                      <h3 className="text-xl font-semibold mb-2">No photos yet</h3>
                      <p className="text-muted-foreground mb-4">Upload your first photo to start building your gallery</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            )}

            {/* Reviews Tab - Creator Only */}
            {user.userType === 'creator' && (
              <TabsContent value="reviews" className="mt-6">
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review: any) => (
                      <div key={review.id} className="border rounded-lg p-4">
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
                  <div className="text-center py-16 px-4">
                    <Star className="w-16 h-16 mx-auto text-muted-foreground mb-3" />
                    <h3 className="text-xl font-semibold mb-2">No reviews yet</h3>
                    <p className="text-muted-foreground">Reviews will appear here</p>
                  </div>
                )}
              </TabsContent>
            )}

            {/* Fans Tab - Creator Only */}
            {user.userType === 'creator' && (
              <TabsContent value="fans" className="mt-6">
                {fansLoading ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div 
                        key={i} 
                        className="aspect-square bg-muted animate-pulse rounded-lg"
                      />
                    ))}
                  </div>
                ) : fans.length === 0 ? (
                  <div className="text-center py-16 px-4">
                    <div className="mb-6 opacity-50">
                      <Users className="w-16 h-16 mx-auto text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No fans yet</h3>
                    <p className="text-muted-foreground">
                      When users favorite your profile, they'll appear here
                    </p>
                  </div>
                ) : (
                  <div 
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                    data-testid="grid-fans"
                  >
                    {fans.map((fan) => (
                      <div 
                        key={fan.id} 
                        className="border rounded-lg p-4 hover-elevate cursor-pointer"
                        data-testid={`card-fan-${fan.id}`}
                      >
                        <div className="flex flex-col items-center text-center gap-3">
                          <Avatar className="w-20 h-20">
                            <AvatarImage src={fan.profileImageUrl || undefined} alt={fan.firstName || 'User'} />
                            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20 text-xl">
                              {fan.firstName?.[0]}{fan.lastName?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold" data-testid={`text-fan-name-${fan.id}`}>
                              {fan.firstName} {fan.lastName}
                            </h3>
                            {fan.location && (
                              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-1">
                                <MapPin className="w-3 h-3" />
                                {fan.location}
                              </p>
                            )}
                          </div>
                          {fan.userType === 'regular' && (
                            <MembershipBadge level={calculateMembershipLevel(fan.totalSpent || 0)} />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            )}

            {/* Analytics Tab - Creator Only */}
            {user.userType === 'creator' && (
              <TabsContent value="analytics" className="mt-6">
                <div className="space-y-6">
                  {/* Time Filter */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Analytics Overview</h3>
                    <div className="flex gap-2">
                      <Button
                        variant={analyticsTimeFilter === '7d' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setAnalyticsTimeFilter('7d')}
                        data-testid="button-filter-7d"
                      >
                        7 Days
                      </Button>
                      <Button
                        variant={analyticsTimeFilter === '30d' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setAnalyticsTimeFilter('30d')}
                        data-testid="button-filter-30d"
                      >
                        30 Days
                      </Button>
                      <Button
                        variant={analyticsTimeFilter === 'all' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setAnalyticsTimeFilter('all')}
                        data-testid="button-filter-all"
                      >
                        All Time
                      </Button>
                    </div>
                  </div>

                  {analyticsLoading ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                          <div key={i} className="border rounded-lg p-4 h-28 animate-pulse bg-muted" />
                        ))}
                      </div>
                      <div className="border rounded-lg p-6 h-64 animate-pulse bg-muted" />
                    </div>
                  ) : analyticsError ? (
                    <div className="border rounded-lg p-8 text-center">
                      <p className="text-muted-foreground">Failed to load analytics. Please try again.</p>
                    </div>
                  ) : (
                  <>
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <BarChart3 className="w-4 h-4 text-primary" />
                        <p className="text-sm text-muted-foreground">Total Views</p>
                      </div>
                      <p className="text-3xl font-bold">{analyticsData?.metrics?.totalViews || 0}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {analyticsTimeFilter === 'all' ? 'All time' : `Last ${analyticsTimeFilter === '7d' ? '7 days' : '30 days'}`}
                      </p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-4 h-4 text-pink-500" />
                        <p className="text-sm text-muted-foreground">Favorites</p>
                      </div>
                      <p className="text-3xl font-bold">{analyticsData?.metrics?.totalFavorites || 0}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Total fans
                      </p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <p className="text-sm text-muted-foreground">Reviews</p>
                      </div>
                      <p className="text-3xl font-bold">{analyticsData?.metrics?.totalReviews || 0}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {analyticsData?.metrics?.avgRating || '0.0'} avg rating
                      </p>
                    </div>
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-green-500" />
                        <p className="text-sm text-muted-foreground">Total Earnings</p>
                      </div>
                      <p className="text-3xl font-bold">
                        ${analyticsData?.metrics?.totalEarnings?.toFixed(0) || 0}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {analyticsData?.metrics?.totalGifts || 0} gifts received
                      </p>
                    </div>
                  </div>

                  {/* Revenue Breakdown by Gift Type */}
                  <div className="border rounded-lg p-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Revenue Breakdown by Gift Type
                    </h4>
                    {analyticsData?.metrics?.totalGifts > 0 ? (
                      <div className="grid md:grid-cols-2 gap-6">
                        <ResponsiveContainer width="100%" height={250}>
                          <PieChart>
                            <Pie
                              data={[
                                { name: 'Rose', value: analyticsData?.giftBreakdown?.rose?.count || 0, amount: analyticsData?.giftBreakdown?.rose?.revenue || 0 },
                                { name: 'Champagne', value: analyticsData?.giftBreakdown?.champagne?.count || 0, amount: analyticsData?.giftBreakdown?.champagne?.revenue || 0 },
                                { name: 'Diamond', value: analyticsData?.giftBreakdown?.diamond?.count || 0, amount: analyticsData?.giftBreakdown?.diamond?.revenue || 0 },
                                { name: 'Yacht', value: analyticsData?.giftBreakdown?.yacht?.count || 0, amount: analyticsData?.giftBreakdown?.yacht?.revenue || 0 },
                              ].filter(item => item.value > 0)}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                            >
                              {[
                                { name: 'Rose', color: '#ec4899' },
                                { name: 'Champagne', color: '#f59e0b' },
                                { name: 'Diamond', color: '#3b82f6' },
                                { name: 'Yacht', color: '#10b981' },
                              ].map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-3">
                          {[
                            { type: 'rose', name: '🌹 Rose', price: '$1', color: 'bg-pink-500' },
                            { type: 'champagne', name: '🍾 Champagne', price: '$5', color: 'bg-amber-500' },
                            { type: 'diamond', name: '💎 Diamond', price: '$25', color: 'bg-blue-500' },
                            { type: 'yacht', name: '🛥️ Yacht', price: '$100', color: 'bg-green-500' },
                          ].map((gift) => {
                            const count = analyticsData?.giftBreakdown?.[gift.type]?.count || 0;
                            const total = analyticsData?.giftBreakdown?.[gift.type]?.revenue || 0;
                            return (
                              <div key={gift.type} className="flex items-center justify-between p-3 rounded-lg border">
                                <div className="flex items-center gap-3">
                                  <div className={`w-3 h-3 rounded-full ${gift.color}`}></div>
                                  <div>
                                    <p className="font-semibold">{gift.name}</p>
                                    <p className="text-xs text-muted-foreground">{gift.price} each</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold">{count}×</p>
                                  <p className="text-xs text-muted-foreground">${(total / 100).toFixed(0)}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">No gifts received yet</p>
                    )}
                  </div>

                  {/* Growth Metrics */}
                  <div className="border rounded-lg p-6">
                    <h4 className="font-semibold mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Key Insights
                    </h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-muted">
                        <p className="text-sm text-muted-foreground mb-1">Engagement Rate</p>
                        <p className="text-2xl font-bold text-blue-500">{analyticsData?.insights?.engagementRate || '0.0'}%</p>
                        <p className="text-xs text-muted-foreground mt-1">Views to favorites ratio</p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted">
                        <p className="text-sm text-muted-foreground mb-1">Avg Gift Value</p>
                        <p className="text-2xl font-bold text-yellow-500">
                          ${analyticsData?.insights?.avgGiftValue || '0'}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Per gift received</p>
                      </div>
                      <div className="p-4 rounded-lg bg-muted">
                        <p className="text-sm text-muted-foreground mb-1">Top Gift Type</p>
                        <p className="text-2xl font-bold text-green-500 capitalize">{analyticsData?.insights?.topGiftType || 'None'}</p>
                        <p className="text-xs text-muted-foreground mt-1">Most received</p>
                      </div>
                    </div>
                  </div>
                  </>
                  )}
                </div>
              </TabsContent>
            )}

            {user.userType === 'regular' && (
              <TabsContent value="favorites" className="mt-6">
              {favoritesLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className="aspect-square bg-muted animate-pulse rounded-lg"
                    />
                  ))}
                </div>
              ) : favorites.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="mb-6 opacity-50">
                    <Heart className="w-16 h-16 mx-auto text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Browse profiles and tap the heart icon to save your favorites
                  </p>
                  <Button 
                    onClick={() => window.location.href = "/feed"}
                    className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
                    data-testid="button-browse"
                  >
                    Browse Profiles
                  </Button>
                </div>
              ) : (
                <div 
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                  data-testid="grid-favorites"
                >
                  {favorites.map((profile) => (
                    <InstagramProfileCard key={profile.id} profile={profile} />
                  ))}
                </div>
              )}
              </TabsContent>
            )}

            {user.userType === 'regular' && (
              <TabsContent value="posts" className="mt-6">
              <div className="text-center py-16 px-4">
                <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
                <p className="text-muted-foreground">
                  Share your first post to get started
                </p>
              </div>
              </TabsContent>
            )}

            {user.userType === 'regular' && (
              <TabsContent value="media" className="mt-6">
              <div className="text-center py-16 px-4">
                <h3 className="text-xl font-semibold mb-2">No media yet</h3>
                <p className="text-muted-foreground">
                  Upload photos and videos to your profile
                </p>
              </div>
              </TabsContent>
            )}
          </Tabs>
        </div>
      </div>

      {/* Favorites Modal */}
      <Dialog open={showFavoritesModal} onOpenChange={setShowFavoritesModal}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Favorites ({user.userType === 'creator' ? (favoritesCountData?.count || 0) : favorites.length})</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            {user.userType === 'creator' ? (
              fans.length > 0 ? (
                fans.map((fan) => (
                  <div key={fan.id} className="flex items-center gap-3 p-3 rounded-lg hover-elevate" data-testid={`modal-fan-${fan.id}`}>
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={fan.profileImageUrl || undefined} alt={fan.firstName || 'User'} />
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20">
                        {fan.firstName?.[0]}{fan.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{fan.firstName} {fan.lastName}</h4>
                      {fan.location && (
                        <p className="text-xs text-muted-foreground">{fan.location}</p>
                      )}
                    </div>
                    {fan.userType === 'regular' && (
                      <MembershipBadge level={calculateMembershipLevel(fan.totalSpent || 0)} />
                    )}
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No fans yet</p>
              )
            ) : (
              favorites.length > 0 ? (
                favorites.map((profile) => (
                  <div 
                    key={profile.id} 
                    className="flex items-center gap-3 p-3 rounded-lg hover-elevate cursor-pointer"
                    onClick={() => window.location.href = `/profiles/${profile.id}`}
                    data-testid={`modal-favorite-${profile.id}`}
                  >
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={profile.imageUrl || undefined} alt={profile.name} />
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20">
                        {profile.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{profile.name}</h4>
                      <p className="text-xs text-muted-foreground">{profile.location}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No favorites yet</p>
              )
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Following Modal */}
      <Dialog open={showFollowingModal} onOpenChange={setShowFollowingModal}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Following (0)</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <p className="text-center text-muted-foreground py-8">Not following anyone yet</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Followers Modal */}
      <Dialog open={showFollowersModal} onOpenChange={setShowFollowersModal}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Followers (0)</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-4">
            <p className="text-center text-muted-foreground py-8">No followers yet</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
