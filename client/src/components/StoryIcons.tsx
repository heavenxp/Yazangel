import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import type { Profile, Service } from "@shared/schema";

export default function StoryIcons() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const userScrollTimeoutRef = useRef<NodeJS.Timeout>();

  const { data: profiles = [] } = useQuery<Profile[]>({
    queryKey: ['/api/profiles'],
  });

  // Get profiles with active stories
  const profilesWithStories = profiles.filter(p => {
    const services = p.services as Service[] | undefined;
    return services && services.length > 0;
  }).slice(0, 20);

  const getMinRate = (profile: Profile) => {
    const services = profile.services as Service[] | undefined;
    if (!services || services.length === 0) return null;
    const rates = services.map((s: Service) => s.hourlyRate);
    return Math.min(...rates);
  };

  // Simulate video stories (every 3rd profile has video)
  const hasVideo = (index: number) => index % 3 === 0;

  // Auto-scroll effect - smooth and performant
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || profilesWithStories.length === 0) return;

    let animationId: number;
    let lastTime = Date.now();
    const scrollSpeed = 20; // pixels per second

    const animate = () => {
      if (!isUserScrolling && container) {
        const now = Date.now();
        const delta = (now - lastTime) / 1000; // seconds
        lastTime = now;

        container.scrollLeft += scrollSpeed * delta;

        // Loop back to start
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isUserScrolling, profilesWithStories.length]);

  // Detect user scrolling
  const handleScroll = () => {
    setIsUserScrolling(true);
    
    // Clear existing timeout
    if (userScrollTimeoutRef.current) {
      clearTimeout(userScrollTimeoutRef.current);
    }
    
    // Resume auto-scroll after 3 seconds of no user interaction
    userScrollTimeoutRef.current = setTimeout(() => {
      setIsUserScrolling(false);
    }, 3000);
  };

  return (
    <div className="border-b bg-background">
      <div className="container mx-auto px-4 py-4">
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onTouchStart={() => setIsUserScrolling(true)}
          onMouseDown={() => setIsUserScrolling(true)}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        >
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
