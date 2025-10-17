import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import ReviewCard from "@/components/ReviewCard";
import VerificationGate from "@/components/VerificationGate";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, Star, Crown, ShieldCheck, MessageSquare } from "lucide-react";
import type { Profile, Review, User, InsertReview } from "@shared/schema";

export default function ProfileDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);

  const { data: profile, isLoading: isProfileLoading } = useQuery<Profile>({
    queryKey: [`/api/profiles/${id}`],
  });

  const { data: reviews = [], isLoading: isReviewsLoading } = useQuery<(Review & { user?: User })[]>({
    queryKey: [`/api/profiles/${id}/reviews`],
  });

  const reviewMutation = useMutation({
    mutationFn: async (data: Omit<InsertReview, 'userId'>) => {
      return await apiRequest('POST', `/api/profiles/${id}/reviews`, data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your review has been posted successfully.",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/profiles/${id}/reviews`] });
      queryClient.invalidateQueries({ queryKey: [`/api/profiles/${id}`] });
      setIsReviewDialogOpen(false);
      setComment("");
      setRating(5);
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to post review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmitReview = () => {
    if (!comment.trim() || comment.length < 10) {
      toast({
        title: "Invalid Review",
        description: "Please write at least 10 characters.",
        variant: "destructive",
      });
      return;
    }

    reviewMutation.mutate({
      profileId: id!,
      rating,
      comment: comment.trim(),
    });
  };

  if (isProfileLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
          <Skeleton className="h-[600px]" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
          <p className="text-center text-muted-foreground">Profile not found</p>
        </div>
      </div>
    );
  }

  if (profile.isExclusive && (!isAuthenticated || !user?.isVerified)) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <VerificationGate />
      </div>
    );
  }

  const allImages = [profile.imageUrl, ...profile.galleryImages];
  const availabilityConfig = {
    available_now: { label: "Available Now", color: "bg-available" },
    available_tonight: { label: "Available Tonight", color: "bg-chart-2" },
    unavailable: { label: "Unavailable", color: "bg-muted" },
  };
  const availability = availabilityConfig[profile.availability as keyof typeof availabilityConfig] || availabilityConfig.unavailable;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-lg overflow-hidden">
              <img
                src={allImages[selectedImage]}
                alt={profile.name}
                className="w-full h-full object-cover"
                data-testid="img-profile-main"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-primary' : 'border-transparent'
                  }`}
                  data-testid={`button-gallery-${idx}`}
                >
                  <img src={img} alt={`${profile.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="font-serif text-4xl font-bold" data-testid="text-profile-name">{profile.name}</h1>
                <div className="flex gap-2">
                  {profile.isExclusive && (
                    <Badge className="bg-exclusive text-black border-0 gap-1">
                      <Crown className="w-3 h-3" />
                      Exclusive
                    </Badge>
                  )}
                  <Badge className={`${availability.color} text-white border-0`}>
                    {availability.label}
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-lg text-muted-foreground mb-4">
                <MapPin className="w-5 h-5" />
                <span data-testid="text-profile-location">{profile.city}, {profile.state}</span>
              </div>

              {profile.tagline && (
                <p className="text-xl font-medium mb-4" data-testid="text-profile-tagline">{profile.tagline}</p>
              )}

              {profile.reviewCount > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.round(profile.rating)
                            ? 'fill-exclusive text-exclusive'
                            : 'fill-muted text-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-lg" data-testid="text-profile-rating">
                    {profile.rating.toFixed(1)}
                  </span>
                  <span className="text-muted-foreground" data-testid="text-profile-review-count">
                    ({profile.reviewCount} reviews)
                  </span>
                </div>
              )}
            </div>

            {profile.description && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">About</h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid="text-profile-description">
                    {profile.description}
                  </p>
                </CardContent>
              </Card>
            )}

            {profile.category && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Category</h3>
                  <Badge variant="outline">{profile.category}</Badge>
                </CardContent>
              </Card>
            )}

            {profile.contactInfo && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
                  <p className="text-muted-foreground" data-testid="text-contact-info">{profile.contactInfo}</p>
                </CardContent>
              </Card>
            )}

            {isAuthenticated && user?.isVerified && (
              <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full" size="lg" data-testid="button-write-review">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Write a Review
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Write a Review</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label>Rating</Label>
                      <div className="flex gap-2 mt-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setRating(i + 1)}
                            className="transition-transform hover:scale-110"
                            data-testid={`button-rating-${i + 1}`}
                          >
                            <Star
                              className={`w-8 h-8 ${
                                i < rating
                                  ? 'fill-exclusive text-exclusive'
                                  : 'fill-muted text-muted'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="comment">Your Review</Label>
                      <Textarea
                        id="comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience... (minimum 10 characters)"
                        rows={5}
                        className="mt-2"
                        data-testid="textarea-review-comment"
                      />
                    </div>
                    <Button
                      onClick={handleSubmitReview}
                      disabled={reviewMutation.isPending}
                      className="w-full"
                      data-testid="button-submit-review"
                    >
                      {reviewMutation.isPending ? "Posting..." : "Post Review"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-12">
          <h2 className="font-serif text-3xl font-bold mb-6">Reviews</h2>
          {isReviewsLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
            </Card>
          ) : (
            <div className="space-y-4" data-testid="list-reviews">
              {reviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
