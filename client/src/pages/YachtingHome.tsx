import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import YachtingHeader from "@/components/YachtingHeader";
import StoryIcons from "@/components/StoryIcons";
import FilterChips from "@/components/FilterChips";
import AdvancedFilters, { type FilterState } from "@/components/AdvancedFilters";
import InstagramProfileCard from "@/components/InstagramProfileCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Search, Filter, ArrowLeft } from "lucide-react";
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
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });

  // Memoize expensive calculations
  const { countries, states, cities, filteredProfiles } = useMemo(() => {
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

    let filtered = profiles.filter(profile => {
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
      if (advancedFilters.height && profile.height !== advancedFilters.height) return false;
      if (advancedFilters.bodyType && profile.bodyType !== advancedFilters.bodyType) return false;
      if (advancedFilters.ethnicity && profile.ethnicity !== advancedFilters.ethnicity) return false;
      if (advancedFilters.hairColor && profile.hairColor !== advancedFilters.hairColor) return false;
      if (advancedFilters.eyeColor && profile.eyeColor !== advancedFilters.eyeColor) return false;
      if (advancedFilters.piercings !== undefined && profile.piercings !== advancedFilters.piercings) return false;
      if (advancedFilters.tattoos !== undefined && profile.tattoos !== advancedFilters.tattoos) return false;
      if (advancedFilters.smokes !== undefined && profile.smokes !== advancedFilters.smokes) return false;
      if (advancedFilters.drinks !== undefined && profile.drinks !== advancedFilters.drinks) return false;
      if (advancedFilters.education && profile.education !== advancedFilters.education) return false;

      return true;
    });

    return { countries, states, cities, filteredProfiles: filtered };
  }, [profiles, verifiedOnly, onlineOnly, advancedFilters]);

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <YachtingHeader />
        <div className="container mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertDescription>Failed to load profiles. Please try again later.</AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      {/* Story Icons Section */}
      <div className="border-b border-border/40 py-2">
        <div className="container mx-auto px-4">
          <StoryIcons />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="mb-4"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        {/* Filters */}
        <div className="mb-6 space-y-3">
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
            countries={countries}
            states={states}
            cities={cities}
            onClearAll={() => {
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
            }}
          />
        </div>

        {/* Profile Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredProfiles.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-4">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No profiles found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters to see more results
            </p>
            <Button
              onClick={() => {
                setVerifiedOnly(false);
                setOnlineOnly(false);
                setTrendingOnly(false);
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
              }}
              data-testid="button-clear-filters"
            >
              <Filter className="w-4 h-4 mr-2" />
              Clear All Filters
            </Button>
          </div>
        ) : (
          <div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            data-testid="grid-profiles"
          >
            {filteredProfiles.map((profile) => (
              <InstagramProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
