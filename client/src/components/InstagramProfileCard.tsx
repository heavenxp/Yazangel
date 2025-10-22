import { Badge } from "@/components/ui/badge";
import { MapPin, Crown, Star, CheckCircle } from "lucide-react";
import { useState, useRef } from "react";
import { useLocation } from "wouter";
import type { Profile } from "@shared/schema";

interface InstagramProfileCardProps {
  profile: Profile;
}

export default function InstagramProfileCard({ profile }: InstagramProfileCardProps) {
  const [, setLocation] = useLocation();
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const touchMoveThreshold = 10; // pixels

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;

    const touch = e.changedTouches[0];
    const deltaX = Math.abs(touch.clientX - touchStart.x);
    const deltaY = Math.abs(touch.clientY - touchStart.y);

    // Only navigate if touch moved less than threshold (it's a tap, not a scroll)
    if (deltaX < touchMoveThreshold && deltaY < touchMoveThreshold) {
      e.preventDefault();
      setLocation(`/profile/${profile.id}`);
    }

    setTouchStart(null);
  };

  const handleClick = (e: React.MouseEvent) => {
    setLocation(`/profile/${profile.id}`);
  };

  const getMinRate = () => {
    if (!profile.services || !Array.isArray(profile.services) || profile.services.length === 0) {
      return null;
    }
    const rates = profile.services.map((s: any) => s.hourlyRate);
    return Math.min(...rates);
  };

  const minRate = getMinRate();

  return (
    <div
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="button"
      tabIndex={0}
      className="group overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer rounded-lg border bg-card touch-manipulation"
      data-testid={`card-profile-${profile.id}`}
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="relative aspect-square overflow-hidden">
        {/* Gradient Background Fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400" />
        
        {/* Profile Image */}
        <img
          src={profile.imageUrl}
          alt={profile.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          data-testid={`img-profile-${profile.id}`}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
        
        {/* Online status dot */}
        <div className="absolute top-2 right-2 pointer-events-none">
          <div className={`w-3 h-3 rounded-full border-2 border-white ${
            profile.isOnline ? 'bg-online' : 'bg-offline'
          }`} data-testid={`status-${profile.id}`} />
        </div>

        {/* Verified checkmark */}
        {profile.isExclusive && (
          <div className="absolute top-2 left-2 z-10 pointer-events-none" data-testid={`verified-${profile.id}`}>
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary shadow-lg">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
        
        {/* Profile info */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 pointer-events-none">
          <div className="space-y-0.5">
            <h3 className="text-sm font-medium text-white truncate leading-tight" data-testid={`text-name-${profile.id}`}>
              {profile.name}{profile.age ? `, ${profile.age}` : ''}
            </h3>
            <div className="flex items-center gap-0.5 text-xs text-white/70 leading-none">
              <MapPin className="w-2.5 h-2.5 flex-shrink-0" />
              <span className="truncate" data-testid={`text-city-${profile.id}`}>{profile.city}</span>
            </div>
            
            {/* Compact badges */}
            {(minRate || (profile.tags && profile.tags.length > 0) || profile.rating) && (
              <div className="flex items-center gap-1 pt-0.5 text-xs">
                {minRate && (
                  <span className="px-1.5 py-0.5 rounded-sm bg-primary/90 text-white font-medium leading-none" data-testid={`rate-${profile.id}`}>
                    ${minRate}/hr
                  </span>
                )}
                {profile.tags && profile.tags.slice(0, 1).map((tag, index) => (
                  <span
                    key={index}
                    className="px-1.5 py-0.5 rounded-sm bg-white/15 backdrop-blur-sm text-white leading-none"
                    data-testid={`tag-${tag}-${profile.id}`}
                  >
                    {tag}
                  </span>
                ))}
                {profile.rating > 0 && (
                  <span className="px-1.5 py-0.5 rounded-sm bg-white/15 backdrop-blur-sm text-white flex items-center gap-0.5 leading-none" data-testid={`rating-${profile.id}`}>
                    <Star className="w-2.5 h-2.5 flex-shrink-0 fill-yellow-400 text-yellow-400" />
                    {profile.rating.toFixed(1)}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
