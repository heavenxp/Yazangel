import { Badge } from "@/components/ui/badge";
import { MapPin, Crown } from "lucide-react";
import type { Profile } from "@shared/schema";

interface InstagramProfileCardProps {
  profile: Profile;
}

export default function InstagramProfileCard({ profile }: InstagramProfileCardProps) {
  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    window.location.href = `/profile/${profile.id}`;
  };

  return (
    <div
      onClick={handleClick}
      onTouchEnd={handleClick}
      role="button"
      tabIndex={0}
      className="group overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer rounded-lg border bg-card touch-manipulation"
      data-testid={`card-profile-${profile.id}`}
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={profile.imageUrl}
          alt={profile.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          data-testid={`img-profile-${profile.id}`}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
        
        {/* Online status dot */}
        <div className="absolute top-2 right-2 pointer-events-none">
          <div className={`w-3 h-3 rounded-full border-2 border-white ${
            profile.isOnline ? 'bg-online' : 'bg-offline'
          }`} data-testid={`status-${profile.id}`} />
        </div>

        {/* Exclusive badge */}
        {profile.isExclusive && (
          <div className="absolute top-2 left-2 pointer-events-none">
            <Badge className="bg-exclusive text-black border-0 gap-1 text-xs">
              <Crown className="w-3 h-3" />
            </Badge>
          </div>
        )}
        
        {/* Profile info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 pointer-events-none">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate" data-testid={`text-name-${profile.id}`}>
                {profile.name}, {profile.age || '—'}
              </h3>
              <div className="flex items-center gap-1 text-xs text-white/80">
                <MapPin className="w-3 h-3" />
                <span className="truncate" data-testid={`text-city-${profile.id}`}>{profile.city}</span>
              </div>
            </div>
          </div>
          
          {/* Tags */}
          {profile.tags && profile.tags.length > 0 && (
            <div className="flex gap-1 flex-wrap mt-2">
              {profile.tags.slice(0, 3).map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-xs px-2 py-0 h-5 bg-white/20 backdrop-blur text-white border-0"
                  data-testid={`tag-${tag}-${profile.id}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
