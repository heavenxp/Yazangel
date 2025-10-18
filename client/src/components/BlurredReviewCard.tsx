import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Lock } from "lucide-react";
import type { Review } from "@shared/schema";

interface BlurredReviewCardProps {
  review: Review;
}

export default function BlurredReviewCard({ review }: BlurredReviewCardProps) {
  return (
    <Card className="relative overflow-hidden" data-testid={`card-blurred-review-${review.id}`}>
      <CardContent className="p-6">
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.rating
                  ? 'fill-primary text-primary'
                  : 'fill-muted text-muted'
              }`}
            />
          ))}
        </div>
        
        <div className="relative">
          <p className="text-sm leading-relaxed blur-sm select-none">
            {review.comment.substring(0, 80)}...
          </p>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background flex items-center justify-center">
            <div className="text-center space-y-3">
              <Lock className="w-8 h-8 mx-auto text-muted-foreground" />
              <p className="text-sm font-semibold">Subscribe to view reviews</p>
              <Button size="sm" data-testid="button-subscribe">
                Unlock Reviews
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
