import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import type { Profile } from "@shared/schema";
import { Heart, Lock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import YachtingHeader from "@/components/YachtingHeader";
import { Link } from "wouter";

export default function Favorites() {
  const { isAuthenticated } = useAuth();

  const { data: favorites = [], isLoading } = useQuery<Profile[]>({
    queryKey: ['/api/favorites'],
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Lock className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-3">Login Required</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to view your favorite profiles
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">My Favorites</h1>
            <p className="text-muted-foreground">Your saved profiles</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="aspect-square bg-muted animate-pulse rounded-lg"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="mb-4"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary fill-primary" />
            My Favorites
          </h1>
          <p className="text-muted-foreground">
            {favorites.length === 0 
              ? "You haven't saved any profiles yet" 
              : `${favorites.length} saved ${favorites.length === 1 ? 'profile' : 'profiles'}`
            }
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16 px-4 max-w-md mx-auto">
            <div className="mb-6 opacity-50">
              <Heart className="w-16 h-16 mx-auto text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
            <p className="text-muted-foreground mb-6">
              Browse profiles and tap the heart icon to save your favorites
            </p>
            <Link href="/feed">
              <Button data-testid="button-browse">
                Browse Profiles
              </Button>
            </Link>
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
