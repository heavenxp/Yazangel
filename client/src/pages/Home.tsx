import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProfileCard from "@/components/ProfileCard";
import LeaderboardCard from "@/components/LeaderboardCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Grid3x3 } from "lucide-react";
import type { Profile } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [exclusiveOnly, setExclusiveOnly] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { data: profiles = [], isLoading, error } = useQuery<Profile[]>({
    queryKey: ['/api/profiles'],
  });

  const cities = Array.from(new Set(profiles.map(p => p.city))).sort();
  const categories = Array.from(new Set(profiles.map(p => p.category).filter(Boolean) as string[])).sort();

  const filteredProfiles = profiles.filter(profile => {
    if (searchQuery && !profile.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedCity && profile.city !== selectedCity) {
      return false;
    }
    if (selectedAvailability.length > 0 && !selectedAvailability.includes(profile.availability)) {
      return false;
    }
    if (exclusiveOnly && !profile.isExclusive) {
      return false;
    }
    if (selectedCategories.length > 0 && (!profile.category || !selectedCategories.includes(profile.category))) {
      return false;
    }
    if (profile.isExclusive) {
      return false; // Hide exclusive profiles in public section
    }
    return true;
  });

  const topProfiles = [...profiles]
    .filter(p => !p.isExclusive)
    .sort((a, b) => {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    })
    .slice(0, 10);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCity("");
    setSelectedAvailability([]);
    setExclusiveOnly(false);
    setSelectedCategories([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
        <div className="flex gap-8">
          <FilterSidebar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            selectedAvailability={selectedAvailability}
            onAvailabilityChange={setSelectedAvailability}
            exclusiveOnly={exclusiveOnly}
            onExclusiveOnlyChange={setExclusiveOnly}
            selectedCategories={selectedCategories}
            onCategoriesChange={setSelectedCategories}
            onClearFilters={handleClearFilters}
            cities={cities}
            categories={categories}
          />

          <div className="flex-1 min-w-0">
            <Tabs defaultValue="browse" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="browse" className="gap-2" data-testid="tab-browse">
                  <Grid3x3 className="w-4 h-4" />
                  Browse Profiles
                </TabsTrigger>
                <TabsTrigger value="leaderboard" className="gap-2" data-testid="tab-leaderboard">
                  <Trophy className="w-4 h-4" />
                  Top Rated
                </TabsTrigger>
              </TabsList>

              <TabsContent value="browse" className="mt-0">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Skeleton key={i} className="aspect-[3/4]" />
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
                      No profiles found matching your filters. Try adjusting your search criteria.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-profiles">
                    {filteredProfiles.map(profile => (
                      <ProfileCard key={profile.id} profile={profile} />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="leaderboard" className="mt-0">
                <div className="max-w-3xl mx-auto">
                  <h2 className="font-serif text-2xl font-bold mb-6">Top Rated Profiles</h2>
                  {isLoading ? (
                    <div className="space-y-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Skeleton key={i} className="h-24" />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4" data-testid="list-leaderboard">
                      {topProfiles.map((profile, index) => (
                        <LeaderboardCard key={profile.id} profile={profile} rank={index + 1} />
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
