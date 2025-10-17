import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Trophy, Medal, Award } from "lucide-react";
import { Link } from "wouter";
import type { Profile } from "@shared/schema";

interface LeaderboardCardProps {
  profile: Profile;
  rank: number;
}

export default function LeaderboardCard({ profile, rank }: LeaderboardCardProps) {
  const getMedalIcon = () => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-exclusive" />;
      case 2:
        return <Medal className="w-6 h-6 text-muted-foreground" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return null;
    }
  };

  const getMedalBg = () => {
    switch (rank) {
      case 1:
        return 'bg-exclusive/10';
      case 2:
        return 'bg-muted';
      case 3:
        return 'bg-amber-600/10';
      default:
        return 'bg-muted';
    }
  };

  return (
    <Link href={`/profile/${profile.id}`}>
      <Card className="hover-elevate active-elevate-2 cursor-pointer transition-all" data-testid={`card-leaderboard-${rank}`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            {/* Rank */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-full ${getMedalBg()} flex items-center justify-center`}>
              {rank <= 3 ? (
                getMedalIcon()
              ) : (
                <span className="text-xl font-bold text-muted-foreground" data-testid={`text-rank-${rank}`}>
                  {rank}
                </span>
              )}
            </div>

            {/* Profile Image */}
            <Avatar className="h-16 w-16">
              <AvatarImage
                src={profile.imageUrl}
                alt={profile.name}
                className="object-cover"
              />
            </Avatar>

            {/* Profile Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg mb-1 truncate" data-testid={`text-profile-name-${rank}`}>
                {profile.name}
              </h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <MapPin className="w-4 h-4" />
                <span data-testid={`text-location-${rank}`}>{profile.city}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-exclusive text-exclusive" />
                  <span className="font-semibold" data-testid={`text-rating-${rank}`}>
                    {profile.rating.toFixed(1)}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground" data-testid={`text-reviews-${rank}`}>
                  {profile.reviewCount} reviews
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
