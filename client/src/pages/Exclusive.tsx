import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProfileCard from "@/components/ProfileCard";
import VerificationGate from "@/components/VerificationGate";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Crown, ArrowLeft } from "lucide-react";
import type { Profile } from "@shared/schema";

export default function Exclusive() {
  const { user, isLoading: isAuthLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [exclusiveOnly, setExclusiveOnly] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isAuthLoading, toast]);

  const { data: profiles = [], isLoading, error } = useQuery<Profile[]>({
    queryKey: ['/api/profiles'],
    enabled: isAuthenticated && !!user?.isVerified,
  });

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!user?.isVerified) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <VerificationGate />
      </div>
    );
  }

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
    return true;
  });

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCity("");
    setSelectedAvailability([]);
    setExclusiveOnly(true);
    setSelectedCategories([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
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
          <div className="flex items-center gap-3 mb-2">
            <Crown className="w-8 h-8 text-exclusive" />
            <h1 className="font-serif text-4xl font-bold">Exclusive Access</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Premium verified profiles available only to verified members
          </p>
        </div>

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
                  No exclusive profiles found matching your filters. Try adjusting your search criteria.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-exclusive-profiles">
                {filteredProfiles.map(profile => (
                  <ProfileCard key={profile.id} profile={profile} showExclusive={true} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
