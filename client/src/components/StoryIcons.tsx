import { Crown, Lock, Play } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useRef, useState } from "react";
import type { Profile, Service } from "@shared/schema";

export default function StoryIcons() {
  const { user } = useAuth();
  const isVerified = user?.isVerified;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const { data: profiles = [] } = useQuery<Profile[]>({
    queryKey: ['/api/profiles'],
  });

  // Get profiles with active stories (show more for auto-scroll effect)
  const profilesWithStories = profiles.filter(p => {
    const services = p.services as Service[] | undefined;
    return services && services.length > 0;
  }).slice(0, 20); // Increased to 20 for better carousel

  const getMinRate = (profile: Profile) => {
    const services = profile.services as Service[] | undefined;
    if (!services || services.length === 0) return null;
    const rates = services.map((s: Service) => s.hourlyRate);
    return Math.min(...rates);
  };

  // Auto-scroll effect
  useEffect(() => {
    if (!scrollContainerRef.current || isPaused || profilesWithStories.length === 0) return;

    const container = scrollContainerRef.current;
    let scrollAmount = 0;
    const scrollSpeed = 0.5; // pixels per frame
    
    const autoScroll = () => {
      if (!isPaused && container) {
        scrollAmount += scrollSpeed;
        container.scrollLeft = scrollAmount;
        
        // Reset when reaching end
        if (scrollAmount >= container.scrollWidth - container.clientWidth) {
          scrollAmount = 0;
        }
      }
      requestAnimationFrame(autoScroll);
    };

    const animationId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, profilesWithStories.length]);

  // Simulate video stories (every 3rd profile has video)
  const hasVideo = (index: number) => index % 3 === 0;

  return (
    <div className="border-b bg-background">
      <div className="container mx-auto px-4 py-4">
        <div 
          ref={scrollContainerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-4 overflow-x-auto scrollbar-hide"
        >
          {/* Exclusive - First */}
          <button
            onClick={() => {
              if (isVerified) {
                window.location.href = '/exclusive';
              } else {
                window.location.href = '/verify';
              }
            }}
            className="flex flex-col items-center gap-2 flex-shrink-0 group"
            data-testid="story-exclusive"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 bg-gradient-to-tr from-primary via-exclusive to-[hsl(45,100%,55%)] p-0.5">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                {isVerified ? (
                  <Crown className="w-8 h-8 text-primary" />
                ) : (
                  <Lock className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
            </div>
            <span className="text-xs font-medium truncate max-w-[4rem] md:max-w-[5rem]">
              Exclusive
            </span>
          </button>

          {/* Profile Stories with Prices */}
          {profilesWithStories.map((profile, index) => {
            const minRate = getMinRate(profile);
            const isVideo = hasVideo(index);
            return (
              <button
                key={profile.id}
                onClick={() => window.location.href = `/profile/${profile.id}`}
                className="flex flex-col items-center gap-2 flex-shrink-0 group"
                data-testid={`story-profile-${profile.id}`}
              >
                <div className="relative">
                  <div 
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 p-0.5 ${
                      isVideo 
                        ? 'bg-gradient-to-tr from-primary via-exclusive to-[hsl(45,100%,55%)] animate-pulse' 
                        : 'bg-gradient-to-tr from-primary via-exclusive to-[hsl(45,100%,55%)]'
                    }`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-background border-2 border-background relative">
                      <img
                        src={profile.imageUrl}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                      {isVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <Play className="w-6 h-6 text-white fill-white drop-shadow-lg" />
                        </div>
                      )}
                    </div>
                  </div>
                  {minRate && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                      ${minRate}
                    </div>
                  )}
                </div>
                <span className="text-xs font-medium truncate max-w-[4rem] md:max-w-[5rem]">
                  {profile.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
