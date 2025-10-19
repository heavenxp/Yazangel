import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import YachtingHeader from "@/components/YachtingHeader";
import StoryIcons from "@/components/StoryIcons";
import FilterChips from "@/components/FilterChips";
import AdvancedFilters, { type FilterState } from "@/components/AdvancedFilters";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import type { Profile } from "@shared/schema";

export default function YachtingHome() {
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [trendingOnly, setTrendingOnly] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState<FilterState>({
    country: undefined,
    state: undefined,
    city: undefined,
    ageMin: undefined,
    ageMax: undefined,
    height: undefined,
    bodyType: undefined,
    ethnicity: undefined,
    hairColor: undefined,
    eyeColor: undefined,
    piercings: undefined,
    tattoos: undefined,
    smokes: undefined,
    drinks: undefined,
    education: undefined,
  });

  const { data: profiles = [], isLoading, error } = useQuery<Profile[]>({
    queryKey: ['/api/profiles'],
  });

  // Get unique countries
  const countries = Array.from(new Set(profiles.map(p => p.country).filter(Boolean) as string[])).sort();
  
  // Filter states based on selected country
  const states = Array.from(
    new Set(
      profiles
        .filter(p => !advancedFilters.country || p.country === advancedFilters.country)
        .map(p => p.state)
        .filter(Boolean) as string[]
    )
  ).sort();
  
  // Filter cities based on selected country and state
  const cities = Array.from(
    new Set(
      profiles
        .filter(p => !advancedFilters.country || p.country === advancedFilters.country)
        .filter(p => !advancedFilters.state || p.state === advancedFilters.state)
        .map(p => p.city)
    )
  ).sort();

  let filteredProfiles = profiles.filter(profile => {
    // Basic filters
    if (verifiedOnly && !profile.isExclusive) return false;
    if (onlineOnly && !profile.isOnline) return false;

    // Location filters
    if (advancedFilters.country && profile.country !== advancedFilters.country) return false;
    if (advancedFilters.state && profile.state !== advancedFilters.state) return false;
    if (advancedFilters.city && profile.city !== advancedFilters.city) return false;

    // Advanced filters
    if (advancedFilters.ageMin && profile.age && profile.age < parseInt(advancedFilters.ageMin)) return false;
    if (advancedFilters.ageMax && profile.age && profile.age > parseInt(advancedFilters.ageMax)) return false;
    if (advancedFilters.bodyType && profile.bodyType !== advancedFilters.bodyType) return false;
    if (advancedFilters.ethnicity && profile.ethnicity !== advancedFilters.ethnicity) return false;
    if (advancedFilters.hairColor && profile.hairColor !== advancedFilters.hairColor) return false;
    if (advancedFilters.eyeColor && profile.eyeColor !== advancedFilters.eyeColor) return false;
    if (advancedFilters.piercings && profile.piercings !== advancedFilters.piercings) return false;
    if (advancedFilters.tattoos && profile.tattoos !== advancedFilters.tattoos) return false;
    if (advancedFilters.smokes && profile.smokes !== advancedFilters.smokes) return false;
    if (advancedFilters.drinks && profile.drinks !== advancedFilters.drinks) return false;
    if (advancedFilters.education && profile.education !== advancedFilters.education) return false;

    return true;
  });

  // Sort by trending (most reviews and highest rating)
  if (trendingOnly) {
    filteredProfiles = [...filteredProfiles].sort((a, b) => {
      const scoreA = (a.reviewCount || 0) * (a.rating || 0);
      const scoreB = (b.reviewCount || 0) * (b.rating || 0);
      return scoreB - scoreA;
    });
  }

  const clearAdvancedFilters = () => {
    setAdvancedFilters({
      country: undefined,
      state: undefined,
      city: undefined,
      ageMin: undefined,
      ageMax: undefined,
      height: undefined,
      bodyType: undefined,
      ethnicity: undefined,
      hairColor: undefined,
      eyeColor: undefined,
      piercings: undefined,
      tattoos: undefined,
      smokes: undefined,
      drinks: undefined,
      education: undefined,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <YachtingHeader />
      <StoryIcons />
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <FilterChips
              verifiedOnly={verifiedOnly}
              onVerifiedChange={setVerifiedOnly}
              onlineOnly={onlineOnly}
              onOnlineChange={setOnlineOnly}
              trendingOnly={trendingOnly}
              onTrendingChange={setTrendingOnly}
            />
            <AdvancedFilters
              filters={advancedFilters}
              onFiltersChange={setAdvancedFilters}
              onClearAll={clearAdvancedFilters}
              countries={countries}
              states={states}
              cities={cities}
            />
          </div>
        </div>
      </div>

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
          <div className="text-center py-16 px-4 max-w-md mx-auto">
            <div className="mb-6 opacity-50">
              <Search className="w-16 h-16 mx-auto text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No profiles found</h3>
            <p className="text-muted-foreground mb-6">
              {verifiedOnly || onlineOnly || trendingOnly || Object.values(advancedFilters).some(Boolean)
                ? "Try adjusting your filters to see more results."
                : "No companions available at the moment."}
            </p>
            {(verifiedOnly || onlineOnly || trendingOnly || Object.values(advancedFilters).some(Boolean)) && (
              <div className="flex gap-2 justify-center">
                <Button
                  variant="outline"
                  onClick={() => {
                    setVerifiedOnly(false);
                    setOnlineOnly(false);
                    setTrendingOnly(false);
                    clearAdvancedFilters();
                  }}
                  data-testid="button-clear-all-filters"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div
            id="profiles-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in duration-500"
            data-testid="grid-instagram-profiles"
          >
            {filteredProfiles.map((profile, index) => (
              <div
                key={profile.id}
                className="animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}
              >
                <InstagramProfileCard profile={profile} />
              </div>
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
