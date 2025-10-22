import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, ShieldCheck } from "lucide-react";
import { format } from "date-fns";
import type { Review, User } from "@shared/schema";

interface ReviewCardProps {
  review: Review & { user?: User };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const user = review.user;
  
  return (
    <Card data-testid={`card-review-${review.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || 'User'} />
            <AvatarFallback className="bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400 text-white font-bold">
              {user?.firstName?.[0] || user?.email?.[0] || 'U'}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm" data-testid={`text-reviewer-name-${review.id}`}>
                  {user?.firstName} {user?.lastName}
                </p>
                {user?.isVerified && (
                  <ShieldCheck className="w-4 h-4 text-verified" data-testid={`icon-verified-${review.id}`} />
                )}
              </div>
              <p className="text-xs text-muted-foreground" data-testid={`text-review-date-${review.id}`}>
                {format(new Date(review.createdAt), 'MMM d, yyyy')}
              </p>
            </div>
            
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating
                      ? 'fill-exclusive text-exclusive'
                      : 'fill-muted text-muted'
                  }`}
                />
              ))}
              <span className="text-sm font-semibold ml-1" data-testid={`text-rating-${review.id}`}>
                {review.rating}.0
              </span>
            </div>
            
            <p className="text-sm text-foreground leading-relaxed" data-testid={`text-comment-${review.id}`}>
              {review.comment}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
