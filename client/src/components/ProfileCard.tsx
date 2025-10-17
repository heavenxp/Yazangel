import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, ShieldCheck, Crown } from "lucide-react";
import { Link } from "wouter";
import type { Profile } from "@shared/schema";

interface ProfileCardProps {
  profile: Profile;
  showExclusive?: boolean;
}

export default function ProfileCard({ profile, showExclusive = false }: ProfileCardProps) {
  const availabilityConfig = {
    available_now: { label: "Available Now", color: "bg-available" },
    available_tonight: { label: "Available Tonight", color: "bg-chart-2" },
    unavailable: { label: "Unavailable", color: "bg-muted" },
  };

  const availability = availabilityConfig[profile.availability as keyof typeof availabilityConfig] || availabilityConfig.unavailable;

  if (profile.isExclusive && !showExclusive) {
    return null;
  }

  return (
    <Link href={`/profile/${profile.id}`} data-testid={`link-profile-${profile.id}`}>
      <Card className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={profile.imageUrl}
            alt={profile.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            data-testid={`img-profile-${profile.id}`}
          />
          
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 right-3 flex justify-between items-start gap-2">
            {profile.isExclusive && (
              <Badge className="bg-exclusive text-black border-0 gap-1" data-testid={`badge-exclusive-${profile.id}`}>
                <Crown className="w-3 h-3" />
                Exclusive
              </Badge>
            )}
            <Badge className={`${availability.color} text-white border-0 ml-auto`} data-testid={`badge-availability-${profile.id}`}>
              {availability.label}
            </Badge>
          </div>
          
          {/* Profile info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <h3 className="font-serif text-xl font-bold mb-1" data-testid={`text-name-${profile.id}`}>
              {profile.name}
            </h3>
            
            <div className="flex items-center gap-2 text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span className="text-white/90" data-testid={`text-location-${profile.id}`}>{profile.city}</span>
            </div>
            
            {profile.tagline && (
              <p className="text-sm text-white/80 line-clamp-2 mb-2" data-testid={`text-tagline-${profile.id}`}>
                {profile.tagline}
              </p>
            )}
            
            {profile.reviewCount > 0 && (
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 fill-exclusive text-exclusive" />
                <span className="font-semibold text-white" data-testid={`text-rating-${profile.id}`}>
                  {profile.rating.toFixed(1)}
                </span>
                <span className="text-white/70" data-testid={`text-review-count-${profile.id}`}>
                  ({profile.reviewCount} reviews)
                </span>
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
