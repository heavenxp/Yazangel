import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import YachtingHeader from "@/components/YachtingHeader";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import MembershipBadge from "@/components/MembershipBadge";
import type { Profile } from "@shared/schema";
import { calculateMembershipLevel, type MembershipLevel } from "@shared/membership";
import { Heart, Camera, Settings, MapPin, Link as LinkIcon, Instagram as InstagramIcon } from "lucide-react";
import { SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function ProfileDashboard() {
  const { isAuthenticated, user } = useAuth();
  
  // Calculate membership level dynamically (for regular users based on spending)
  const accountAgeDays = user ? Math.floor((Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24)) : 0;
  const membershipLevel = user && user.userType === 'regular' ? calculateMembershipLevel(user.totalSpent || 0, accountAgeDays) : 'new' as MembershipLevel;

  const { data: favorites = [], isLoading: favoritesLoading } = useQuery<Profile[]>({
    queryKey: ['/api/favorites'],
    enabled: isAuthenticated,
    staleTime: 2 * 60 * 1000,
  });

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
        {/* Cover Photo */}
        <div className="relative w-full h-48 md:h-64 bg-gradient-to-br from-primary/20 via-pink-500/20 to-yellow-400/20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80"></div>
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm"
            data-testid="button-edit-cover"
          >
            <Camera className="w-4 h-4 mr-2" />
            Edit Cover
          </Button>
        </div>

        {/* Profile Info Section */}
        <div className="px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 -mt-16 md:-mt-20 pb-4 border-b">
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
              <Button
                variant="ghost"
                size="icon"
                className="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-background border-2 border-background shadow-lg"
                data-testid="button-edit-avatar"
              >
                <Camera className="w-4 h-4" />
              </Button>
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
                <div>
                  <span className="font-bold">{favorites.length}</span>
                  <span className="text-muted-foreground ml-1">Favorites</span>
                </div>
                <div>
                  <span className="font-bold">0</span>
                  <span className="text-muted-foreground ml-1">Following</span>
                </div>
                <div>
                  <span className="font-bold">0</span>
                  <span className="text-muted-foreground ml-1">Followers</span>
                </div>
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

            {/* Edit Profile Button */}
            <Button
              variant="outline"
              onClick={() => window.location.href = '/account'}
              className="md:mb-4"
              data-testid="button-edit-profile"
            >
              <Settings className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="favorites" className="w-full mt-6">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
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
            </TabsList>

            {/* Favorites Tab */}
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

            {/* Posts Tab */}
            <TabsContent value="posts" className="mt-6">
              <div className="text-center py-16 px-4">
                <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
                <p className="text-muted-foreground">
                  Share your first post to get started
                </p>
              </div>
            </TabsContent>

            {/* Media Tab */}
            <TabsContent value="media" className="mt-6">
              <div className="text-center py-16 px-4">
                <h3 className="text-xl font-semibold mb-2">No media yet</h3>
                <p className="text-muted-foreground">
                  Upload photos and videos to your profile
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
