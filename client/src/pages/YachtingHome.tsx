import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import YachtingHeader from "@/components/YachtingHeader";
import StoryIcons from "@/components/StoryIcons";
import FilterChips from "@/components/FilterChips";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Profile } from "@shared/schema";

export default function YachtingHome() {
  const [selectedCity, setSelectedCity] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [onlineOnly, setOnlineOnly] = useState(false);

  const { data: profiles = [], isLoading, error } = useQuery<Profile[]>({
    queryKey: ['/api/profiles'],
  });

  const cities = Array.from(new Set(profiles.map(p => p.city))).sort();

  const filteredProfiles = profiles.filter(profile => {
    if (selectedCity && profile.city !== selectedCity) return false;
    if (verifiedOnly && !profile.rating) return false;
    if (onlineOnly && !profile.isOnline) return false;
    if (profile.isExclusive) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <YachtingHeader />
      <StoryIcons />
      <FilterChips
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        verifiedOnly={verifiedOnly}
        onVerifiedChange={setVerifiedOnly}
        onlineOnly={onlineOnly}
        onOnlineChange={setOnlineOnly}
        cities={cities}
      />

      <div className="container mx-auto px-4 py-6">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square" />
            ))}
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertDescription>
              Failed to load profiles. Please try again later.
            </AlertDescription>
          </Alert>
        ) : filteredProfiles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No profiles found. Try adjusting your filters.
            </p>
          </div>
        ) : (
          <div
            id="profiles-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            data-testid="grid-instagram-profiles"
          >
            {filteredProfiles.map(profile => (
              <InstagramProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground">
            18+ Only. Digital companionship advertising platform.
          </p>
        </div>
      </footer>
    </div>
  );
}
