import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import type { Profile } from "@shared/schema";
import { Heart, User, Settings as SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function ProfileDashboard() {
  const { isAuthenticated, user } = useAuth();

  const { data: favorites = [], isLoading: favoritesLoading } = useQuery<Profile[]>({
    queryKey: ['/api/favorites'],
    enabled: isAuthenticated,
  });

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3">Login Required</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to view your profile
            </p>
            <Button 
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-login"
            >
              Log In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-start gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary via-pink-500 to-yellow-400 p-[2px]">
                  <div className="w-full h-full rounded-full bg-background p-[2px]">
                    <Avatar className="w-full h-full">
                      <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'Profile'} />
                      <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20 text-xl">
                        {user.firstName?.[0]}{user.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold" data-testid="text-user-name">
                    {user.firstName} {user.lastName}
                  </h1>
                  <Badge 
                    variant={user.userType === 'creator' ? 'default' : 'secondary'}
                    className="bg-gradient-to-r from-primary to-pink-500"
                    data-testid="badge-user-type"
                  >
                    {user.userType === 'creator' ? 'Creator' : 'Member'}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-4" data-testid="text-user-email">
                  {user.email}
                </p>

                <div className="flex gap-4 text-sm">
                  <div>
                    <span className="font-semibold">{favorites.length}</span>
                    <span className="text-muted-foreground ml-1">Favorites</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.href = '/settings'}
                data-testid="button-edit-profile"
              >
                <SettingsIcon className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Favorites Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary fill-primary" />
            My Favorites
          </h2>
          <p className="text-muted-foreground mb-6">
            {favorites.length === 0 
              ? "You haven't saved any profiles yet" 
              : `${favorites.length} saved ${favorites.length === 1 ? 'profile' : 'profiles'}`
            }
          </p>
        </div>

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
          <div className="text-center py-16 px-4 max-w-md mx-auto">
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
      </div>
    </div>
  );
}
