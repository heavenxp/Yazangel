import { useState, useCallback, useEffect } from "react";
import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import YachtingHeader from "@/components/YachtingHeader";
import VerificationGate from "@/components/VerificationGate";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MapPin, Star, Crown, MessageSquare, Image, Lock, ArrowLeft, ChevronDown, DollarSign, UserPlus, MessageCircle, CheckCircle, XCircle, Share2, X, Eye, Phone, MessageSquareText, FileText, Calendar, Shield, Heart, Mail, ChevronLeft, ChevronRight, LayoutGrid, Grid2x2, SquareIcon, Gift, BarChart3 } from "lucide-react";
import { FaTwitter, FaInstagram } from "react-icons/fa";
import { SiOnlyfans } from "react-icons/si";
import useEmblaCarousel from "embla-carousel-react";
import type { Profile, Review, User, InsertReview, Service } from "@shared/schema";
import GiftDialog from "@/components/GiftDialog";

export default function ProfileDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isRateOpen, setIsRateOpen] = useState(false);
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [imageSize, setImageSize] = useState<'standard' | 'large'>('standard');
  const [showGiftDialog, setShowGiftDialog] = useState(false);
  const [photoComment, setPhotoComment] = useState("");
  
  // Carousel for gallery
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const { data: profile, isLoading: isProfileLoading } = useQuery<Profile>({
    queryKey: [`/api/profiles/${id}`],
  });

  const { data: reviews = [], isLoading: isReviewsLoading } = useQuery<(Review & { user?: User })[]>({
    queryKey: [`/api/profiles/${id}/reviews`],
  });

  const { data: favoriteData } = useQuery<{ isFavorite: boolean }>({
    queryKey: [`/api/favorites/check/${id}`],
    enabled: !!isAuthenticated && !!id,
  });

  // Fetch favorites count for creator profiles
  const { data: favoritesCountData } = useQuery<{ count: number }>({
    queryKey: [`/api/profiles/${id}/favorites-count`],
  });

  const { data: unlockData } = useQuery<{ isUnlocked: boolean }>({
    queryKey: [`/api/unlocks/check/${id}`],
    enabled: isAuthenticated,
  });

  // Fetch profile photos with metadata (id, likeCount, commentCount)
  const { data: profilePhotos = [] } = useQuery<any[]>({
    queryKey: [`/api/photos/${id}`],
    enabled: !!id,
  });

  const isFavorite = favoriteData?.isFavorite ?? false;
  const favoritesCount = favoritesCountData?.count ?? 0;
  const isProfileUnlocked = unlockData?.isUnlocked ?? false;

  const favoriteMutation = useMutation({
    mutationFn: async (action: 'add' | 'remove') => {
      if (action === 'remove') {
        return await apiRequest('DELETE', `/api/favorites/${id}`);
      } else {
        return await apiRequest('POST', `/api/favorites/${id}`);
      }
    },
    onSuccess: (_data, action) => {
      queryClient.invalidateQueries({ queryKey: [`/api/favorites/check/${id}`] });
      queryClient.invalidateQueries({ queryKey: [`/api/profiles/${id}/favorites-count`] });
      toast({
        title: action === 'add' ? "Added" : "Removed",
        description: action === 'add' ? "Added to favorites" : "Removed from favorites",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login Required",
          description: "Please log in to favorite profiles",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update favorites",
        variant: "destructive",
      });
    },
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

  const unlockMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest('POST', `/api/unlocks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/unlocks/check/${id}`] });
      toast({
        title: "Profile Unlocked",
        description: "You can now view all photos",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login Required",
          description: "Please log in to unlock profiles",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to unlock profile",
        variant: "destructive",
      });
    },
  });

  // Get current photo from lightbox index
  const getCurrentPhoto = () => {
    if (lightboxIndex === null || profilePhotos.length === 0) return null;
    return profilePhotos[lightboxIndex];
  };

  const currentPhoto = getCurrentPhoto();
  const currentPhotoId = currentPhoto?.id;

  // Query to check if current photo is liked
  const { data: photoLikeData } = useQuery<{ liked: boolean }>({
    queryKey: [`/api/photos/${currentPhotoId}/liked`],
    enabled: !!isAuthenticated && !!currentPhotoId,
  });

  // Query to get comments for current photo
  const { data: photoCommentsData = [] } = useQuery<any[]>({
    queryKey: [`/api/photos/${currentPhotoId}/comments`],
    enabled: !!currentPhotoId,
  });

  const isPhotoLiked = photoLikeData?.liked ?? false;

  // Mutation to like/unlike photo
  const photoLikeMutation = useMutation({
    mutationFn: async (photoId: number) => {
      return await apiRequest('POST', `/api/photos/${photoId}/like`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/photos/${currentPhotoId}/liked`] });
      queryClient.invalidateQueries({ queryKey: [`/api/photos/${id}`] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login Required",
          description: "Please log in to like photos",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to like photo",
        variant: "destructive",
      });
    },
  });

  // Mutation to add photo comment
  const photoCommentMutation = useMutation({
    mutationFn: async ({ photoId, content }: { photoId: number; content: string }) => {
      return await apiRequest('POST', `/api/photos/${photoId}/comments`, { content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/photos/${currentPhotoId}/comments`] });
      queryClient.invalidateQueries({ queryKey: [`/api/photos/${id}`] });
      setPhotoComment("");
      toast({
        title: "Comment Added",
        description: "Your comment has been posted",
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login Required",
          description: "Please log in to comment on photos",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add comment",
        variant: "destructive",
      });
    },
  });

  const handlePhotoLike = () => {
    if (!currentPhotoId) return;
    photoLikeMutation.mutate(currentPhotoId);
  };

  const handlePhotoComment = () => {
    if (!currentPhotoId || !photoComment.trim()) return;
    photoCommentMutation.mutate({ photoId: currentPhotoId, content: photoComment.trim() });
  };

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
        <YachtingHeader />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Skeleton className="h-[600px]" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <YachtingHeader />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <p className="text-center text-muted-foreground">Profile not found</p>
        </div>
      </div>
    );
  }

  const allImages = [profile.imageUrl, ...profile.galleryImages];

  const getMinRate = () => {
    if (!profile.services || !Array.isArray(profile.services) || profile.services.length === 0) {
      return null;
    }
    const rates = profile.services.map((s: Service) => s.hourlyRate);
    return Math.min(...rates);
  };

  const minRate = getMinRate();
  
  // Determine if photos should be blurred based on blur lock settings
  const shouldBlurPhotos = () => {
    if (!profile) return false;
    
    // No blur if blurLockType is 'none'
    if (profile.blurLockType === 'none') return false;
    
    // Blur for everyone if blurLockType is 'everyone'
    if (profile.blurLockType === 'everyone') return true;
    
    // For 'price' type, blur unless user has unlocked
    if (profile.blurLockType === 'price') {
      return !isProfileUnlocked;
    }
    
    return false;
  };

  const hasUnlockedPhotos = !shouldBlurPhotos();

  const handleUnlock = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to unlock profiles",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
    unlockMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-background">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Back and Share buttons */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            onClick={() => window.location.href = '/'}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowShareDialog(true)}
            data-testid="button-share"
          >
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Profile Header - Modern & Clean */}
        <div className="mb-8">
          {/* Profile Picture - Centered with shadow */}
          <div className="flex justify-center mb-5">
            <div className="relative">
              <Avatar className={`w-28 h-28 border-4 shadow-xl ring-2 ${profile.isOnline ? 'border-online ring-online/30' : 'border-background ring-primary/20'}`} data-testid="avatar-profile">
                <AvatarImage src={profile.imageUrl} alt={profile.name} className="object-cover" />
                <AvatarFallback className="text-3xl font-bold bg-background/40 backdrop-blur-xl text-foreground/80">
                  {profile.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {/* Verification Badge - Only show for verified profiles */}
              {profile.isExclusive && (
                <div className="absolute bottom-0 right-0" data-testid="verification-badge">
                  <div className="relative">
                    <svg className="w-6 h-6 drop-shadow-md" viewBox="0 0 22 22" fill="none">
                      {/* Outer purple circle with transparency */}
                      <circle cx="11" cy="11" r="11" fill="hsl(280, 85%, 60%)" fillOpacity="0.9"/>
                      {/* White border */}
                      <circle cx="11" cy="11" r="9.5" fill="hsl(280, 85%, 60%)" fillOpacity="0.9" stroke="white" strokeWidth="2.5"/>
                      {/* White checkmark */}
                      <path d="M7.5 11L9.5 13.5L14.5 8.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="text-center space-y-3">
            {/* Name */}
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-profile-name">{profile.name}</h1>
              <p className="text-muted-foreground mt-1">
                {profile.age && `${profile.age} • `}
                <MapPin className="inline w-3.5 h-3.5 -mt-0.5" />
                <span data-testid="text-profile-location"> {profile.city}, {profile.state}</span>
              </p>
            </div>

            {/* Stats Row - Follow | Per Hour | Rating */}
            <div className="flex items-center justify-center gap-8 text-center">
              {/* Follow button */}
              <div>
                <div className="mb-0.5">
                  {isAuthenticated ? (
                    <button
                      onClick={() => favoriteMutation.mutate(isFavorite ? 'remove' : 'add')}
                      disabled={favoriteMutation.isPending}
                      className="hover-elevate active-elevate-2 inline-flex items-center justify-center"
                      data-testid="button-favorite-toggle"
                    >
                      <Heart className={`w-7 h-7 ${isFavorite ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        toast({
                          title: "Login Required",
                          description: "Please log in to follow profiles",
                        });
                        setTimeout(() => {
                          window.location.href = "/api/login";
                        }, 500);
                      }}
                      className="hover-elevate active-elevate-2 inline-flex items-center justify-center"
                      data-testid="button-favorite-login"
                    >
                      <Heart className="w-7 h-7 text-muted-foreground" />
                    </button>
                  )}
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">{isFavorite ? 'following' : 'follow'}</div>
              </div>
              
              {/* Per Hour */}
              {minRate && (
                <div>
                  <div className="text-2xl font-bold text-primary mb-0.5">${minRate}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">per hour</div>
                </div>
              )}
              
              {/* Rating */}
              {profile.reviewCount > 0 && (
                <div>
                  <div className="text-2xl font-bold flex items-center justify-center gap-1.5 mb-0.5">
                    <Star className="w-5 h-5 fill-primary text-primary" />
                    <span data-testid="text-profile-rating">{profile.rating.toFixed(1)}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium" data-testid="text-profile-review-count">
                    rating
                  </div>
                </div>
              )}
            </div>

            {/* Tags */}
            {profile.tags && profile.tags.length > 0 && (
              <div className="flex gap-1.5 flex-wrap justify-center pt-2">
                {profile.tags.filter(tag => tag !== 'Model').slice(0, 5).map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons - Message & Send Gift */}
          <div className="flex gap-3 mt-6">
            <Button
              className="flex-1 gap-2 bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white border-0 hover:opacity-90"
              onClick={() => {
                if (!isAuthenticated) {
                  toast({
                    title: "Login Required",
                    description: "Please log in to send messages",
                  });
                  setTimeout(() => {
                    window.location.href = "/api/login";
                  }, 500);
                } else {
                  toast({ title: "Message feature coming soon!" });
                }
              }}
              data-testid="button-message"
            >
              <MessageCircle className="w-4 h-4" />
              Message
            </Button>
            <Button
              variant="outline"
              className="flex-1 gap-2 bg-transparent border-2 border-primary/30 hover:border-primary/50 hover:bg-primary/5"
              onClick={() => {
                if (!isAuthenticated) {
                  toast({
                    title: "Login Required",
                    description: "Please log in to send gifts",
                  });
                  setTimeout(() => {
                    window.location.href = "/api/login";
                  }, 500);
                } else if (profile.ownerUserId) {
                  setShowGiftDialog(true);
                } else {
                  toast({ title: "Unable to send gift to this profile" });
                }
              }}
              data-testid="button-send-gift"
            >
              <Gift className="w-4 h-4" />
              Send Gift
            </Button>
          </div>
        </div>

        {/* Tabs: Album & Reviews - Clean Mia-style layout */}
        <Tabs defaultValue="pictures" className="w-full">
          <div className="flex items-center justify-between mb-6 gap-3">
            <TabsList className="flex-1 grid grid-cols-2">
              <TabsTrigger value="pictures" className="gap-2" data-testid="tab-pictures">
                <Image className="w-4 h-4" />
                Album
              </TabsTrigger>
              <TabsTrigger value="reviews" className="gap-2" data-testid="tab-reviews">
                <Star className="w-4 h-4" />
                Reviews
              </TabsTrigger>
            </TabsList>
            
            {/* Image Layout Filter - Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-9 w-9"
                  data-testid="button-layout-filter"
                >
                  <LayoutGrid className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem 
                  onClick={() => setImageSize('standard')}
                  data-testid="menu-size-standard"
                  className="cursor-pointer"
                >
                  <SquareIcon className="w-4 h-4 mr-2" />
                  <span>Single View</span>
                  {imageSize === 'standard' && <CheckCircle className="w-4 h-4 ml-auto text-primary" />}
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setImageSize('large')}
                  data-testid="menu-size-large"
                  className="cursor-pointer"
                >
                  <Grid2x2 className="w-4 h-4 mr-2" />
                  <span>Grid View</span>
                  {imageSize === 'large' && <CheckCircle className="w-4 h-4 ml-auto text-primary" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Pictures Tab */}
          <TabsContent value="pictures" className="mt-0">
            <div className="space-y-4">
              {imageSize === 'standard' ? (
                /* Single Image Carousel - 1x1 */
                <div className="relative">
                  <div className="overflow-hidden rounded-lg" ref={emblaRef}>
                    <div className="flex touch-pan-y">
                      {allImages.map((img, idx) => (
                        <div
                          key={idx}
                          className="flex-[0_0_100%] min-w-0"
                          data-testid={`img-gallery-${idx}`}
                        >
                          <div className="relative aspect-square rounded-lg overflow-hidden">
                            <img
                              src={img}
                              alt={`${profile.name} ${idx + 1}`}
                              className={`w-full h-full object-cover ${
                                !hasUnlockedPhotos ? 'blur-xl' : 'cursor-pointer'
                              }`}
                              onClick={() => hasUnlockedPhotos && setLightboxIndex(idx)}
                            />
                            {/* Image counter - Show for all users */}
                            <div className="absolute top-3 right-3 bg-black/70 text-white text-sm px-3 py-1.5 rounded-full">
                              {selectedIndex + 1} / {allImages.length}
                            </div>
                            {!hasUnlockedPhotos && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                <Button
                                  variant="default"
                                  className="gap-2"
                                  onClick={() => window.location.href = '/verify'}
                                  data-testid="button-unlock-photos"
                                >
                                  <Lock className="w-4 h-4" />
                                  Unlock Photos
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Arrows - Show for all users */}
                  {allImages.length > 1 && (
                    <>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 border-white/20 hover:bg-black/70 text-white"
                        onClick={scrollPrev}
                        data-testid="button-carousel-prev"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 border-white/20 hover:bg-black/70 text-white"
                        onClick={scrollNext}
                        data-testid="button-carousel-next"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </>
                  )}

                  {/* Dots Indicator - Show for all users */}
                  {allImages.length > 1 && (
                    <div className="flex justify-center gap-2 mt-4">
                      {allImages.map((_, idx) => (
                        <button
                          key={idx}
                          className={`w-2 h-2 rounded-full transition-all ${
                            idx === selectedIndex 
                              ? 'bg-primary w-6' 
                              : 'bg-muted-foreground/30'
                          }`}
                          onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                          data-testid={`button-carousel-dot-${idx}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* 2-Column Grid - 2x2 */
                <div className="grid grid-cols-2 gap-3">
                  {allImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square rounded-lg overflow-hidden group"
                      data-testid={`img-gallery-${idx}`}
                    >
                      <img
                        src={img}
                        alt={`${profile.name} ${idx + 1}`}
                        className={`w-full h-full object-cover transition-all ${
                          !hasUnlockedPhotos ? 'blur-xl' : 'hover:scale-105 cursor-pointer'
                        }`}
                        onClick={() => hasUnlockedPhotos && setLightboxIndex(idx)}
                      />
                      {/* Image counter */}
                      {hasUnlockedPhotos && (
                        <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          {idx + 1} / {allImages.length}
                        </div>
                      )}
                      {!hasUnlockedPhotos && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          {profile.blurLockType === 'everyone' ? (
                            <div className="flex flex-col items-center gap-2 text-white text-center">
                              <Lock className="w-6 h-6" />
                              <p className="text-xs">Private</p>
                            </div>
                          ) : profile.blurLockType === 'price' ? (
                            <Button
                              variant="default"
                              size="sm"
                              className="gap-2"
                              onClick={handleUnlock}
                              disabled={unlockMutation.isPending}
                              data-testid="button-unlock-photos"
                            >
                              <Lock className="w-3 h-3" />
                              {unlockMutation.isPending ? 'Unlocking...' : `Unlock $${profile.unlockPrice}`}
                            </Button>
                          ) : null}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* 4 Separate Collapsible Sections */}
              <div className="space-y-3">
                {/* About */}
                {profile.description && (
                  <Collapsible open={isAboutOpen} onOpenChange={setIsAboutOpen}>
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between h-auto py-3"
                        data-testid="button-about-toggle"
                      >
                        <span className="font-semibold flex items-center gap-2">
                          <FileText className="w-5 h-5" />
                          About
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <Card className="mt-2">
                        <CardContent className="p-4">
                          <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line" data-testid="text-profile-description">
                            {profile.description}
                          </p>
                        </CardContent>
                      </Card>
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {/* Rate */}
                {profile.services && Array.isArray(profile.services) && profile.services.length > 0 && (
                  <Collapsible open={isRateOpen} onOpenChange={setIsRateOpen}>
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between h-auto py-3"
                        data-testid="button-rate-toggle"
                      >
                        <span className="font-semibold flex items-center gap-2">
                          <DollarSign className="w-5 h-5" />
                          Rate
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isRateOpen ? 'rotate-180' : ''}`} />
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <Card className="mt-2">
                        <CardContent className="p-4">
                          <div className="space-y-2">
                            {profile.services.map((service: Service, idx: number) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                                data-testid={`service-${idx}`}
                              >
                                <p className="text-sm font-medium">{service.name}</p>
                                <p className="text-sm font-bold text-primary">
                                  ${service.hourlyRate}/hr
                                </p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {/* Availability */}
                {profile.availabilitySchedule && (
                  <Collapsible open={isAvailabilityOpen} onOpenChange={setIsAvailabilityOpen}>
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between h-auto py-3"
                        data-testid="button-availability-toggle"
                      >
                        <span className="font-semibold flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          Availability
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isAvailabilityOpen ? 'rotate-180' : ''}`} />
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <Card className="mt-2">
                        <CardContent className="p-4">
                          <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line" data-testid="text-availability">
                            {profile.availabilitySchedule}
                          </p>
                        </CardContent>
                      </Card>
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {/* Policy */}
                {profile.policy && (
                  <Collapsible open={isPolicyOpen} onOpenChange={setIsPolicyOpen}>
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between h-auto py-3"
                        data-testid="button-policy-toggle"
                      >
                        <span className="font-semibold flex items-center gap-2">
                          <Shield className="w-5 h-5" />
                          Policy
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isPolicyOpen ? 'rotate-180' : ''}`} />
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <Card className="mt-2">
                        <CardContent className="p-4">
                          <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line" data-testid="text-policy">
                            {profile.policy}
                          </p>
                        </CardContent>
                      </Card>
                    </CollapsibleContent>
                  </Collapsible>
                )}
              </div>

              {/* Contact Information - Login Required */}
              {isAuthenticated && (profile.phoneNumber || (profile.socialMedia && typeof profile.socialMedia === 'object' && Object.keys(profile.socialMedia).length > 0)) && (
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="font-semibold text-lg">Contact</h3>

                    <div className="flex gap-3">
                      {profile.phoneNumber && (
                        <>
                          <a 
                            href={`tel:${profile.phoneNumber}`}
                            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                            data-testid="link-phone"
                            title="Call"
                          >
                            <Phone className="w-5 h-5 text-primary" />
                          </a>
                          <a 
                            href={`sms:${profile.phoneNumber}`}
                            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                            data-testid="link-message"
                            title="Text Message"
                          >
                            <MessageSquareText className="w-5 h-5 text-primary" />
                          </a>
                        </>
                      )}

                      {profile.socialMedia && typeof profile.socialMedia === 'object' && (
                        <>
                          {(profile.socialMedia as any).twitter && (
                            <a
                              href={(profile.socialMedia as any).twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                              data-testid="link-twitter"
                              title="Twitter"
                            >
                              <FaTwitter className="w-5 h-5 text-primary" />
                            </a>
                          )}
                          {(profile.socialMedia as any).instagram && (
                            <a
                              href={(profile.socialMedia as any).instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                              data-testid="link-instagram"
                              title="Instagram"
                            >
                              <FaInstagram className="w-5 h-5 text-primary" />
                            </a>
                          )}
                          {(profile.socialMedia as any).onlyfans && (
                            <a
                              href={(profile.socialMedia as any).onlyfans}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                              data-testid="link-onlyfans"
                              title="OnlyFans"
                            >
                              <SiOnlyfans className="w-5 h-5 text-primary" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Login Prompt for Contact - Non-authenticated users */}
              {!isAuthenticated && (profile.phoneNumber || (profile.socialMedia && typeof profile.socialMedia === 'object' && Object.keys(profile.socialMedia).length > 0)) && (
                <Card className="border-primary/20">
                  <CardContent className="p-6 text-center space-y-3">
                    <Lock className="w-8 h-8 mx-auto text-muted-foreground" />
                    <h3 className="font-semibold">Contact Information Hidden</h3>
                    <p className="text-sm text-muted-foreground">
                      Please log in to view contact details
                    </p>
                    <Button 
                      onClick={() => window.location.href = "/api/login"}
                      className="gap-2"
                      data-testid="button-login-contact"
                    >
                      Login to View Contact
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="mt-0">
            <div className="space-y-4">
              {isAuthenticated && user?.isVerified && (
                <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" data-testid="button-write-review">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Write a Review
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Write a Review</DialogTitle>
                      <DialogDescription>Share your experience with this creator</DialogDescription>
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
                                    ? 'fill-primary text-primary'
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

              {!isAuthenticated && (
                <Card>
                  <CardContent className="p-6 text-center">
                    <Lock className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">
                      Login to view and post reviews
                    </p>
                    <Button onClick={() => window.location.href = '/api/login'}>
                      Login
                    </Button>
                  </CardContent>
                </Card>
              )}

              {isReviewsLoading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-32" />
                  ))}
                </div>
              ) : reviews.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">
                      No reviews yet. Be the first to review!
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4" data-testid="list-reviews">
                  {reviews.map(review => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex">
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
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed">{review.comment}</p>
                        {review.user && (
                          <p className="text-xs text-muted-foreground mt-2">
                            by @{review.user.username}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>



        {/* Lightbox Modal - Clean Instagram/Fanvue Style */}
        {lightboxIndex !== null && currentPhoto && (
          <Dialog open={lightboxIndex !== null} onOpenChange={() => {
            console.log("🎯 NEW LIGHTBOX CODE IS RUNNING! Full screen black dialog");
            setLightboxIndex(null);
          }}>
            <DialogContent className="max-w-none w-screen h-screen p-0 bg-black overflow-hidden border-0 gap-0 [&>button]:hidden !left-0 !top-0 !translate-x-0 !translate-y-0 fixed inset-0">
              <DialogTitle className="sr-only">Photo Viewer</DialogTitle>
              <DialogDescription className="sr-only">View profile photos</DialogDescription>
              
              {/* Header - Profile Info */}
              <div className="absolute top-0 left-0 right-0 z-50 bg-black px-4 py-3 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={profile.imageUrl} alt={profile.name} />
                      <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
                        {profile.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-white text-sm">{profile.name}</p>
                      </div>
                      <p className="text-xs text-white/60">@{profile.username}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/60">
                      {new Date(currentPhoto.createdAt).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/10"
                      onClick={() => {
                        console.log("🎯 Closing lightbox");
                        setLightboxIndex(null);
                      }}
                      data-testid="button-close-lightbox"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
                {/* Photo Caption */}
                {currentPhoto.caption && (
                  <p className="text-white text-sm mt-3 leading-relaxed" data-testid="text-photo-caption">
                    {currentPhoto.caption}
                  </p>
                )}
              </div>

              {/* Main Image Container */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Full screen blurred background when locked */}
                {shouldBlurPhotos() && (
                  <img
                    src={currentPhoto.url}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover blur-3xl"
                  />
                )}

                {/* Clear image when unlocked */}
                {!shouldBlurPhotos() && (
                  <>
                    {/* Navigation Arrows */}
                    {lightboxIndex > 0 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-40 text-white hover:bg-white/20 w-12 h-12 rounded-full"
                        onClick={() => setLightboxIndex(lightboxIndex - 1)}
                        data-testid="button-prev-image"
                      >
                        <ChevronLeft className="w-8 h-8" />
                      </Button>
                    )}

                    {lightboxIndex < profilePhotos.length - 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-40 text-white hover:bg-white/20 w-12 h-12 rounded-full"
                        onClick={() => setLightboxIndex(lightboxIndex + 1)}
                        data-testid="button-next-image"
                      >
                        <ChevronRight className="w-8 h-8" />
                      </Button>
                    )}

                    {/* Image */}
                    <img
                      src={currentPhoto.url}
                      alt={`${profile.name} ${lightboxIndex + 1}`}
                      className="relative z-10 max-w-full max-h-full object-contain"
                      data-testid="img-lightbox"
                    />
                  </>
                )}

                {/* Unlock Overlay - Centered card when locked */}
                {shouldBlurPhotos() && (
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="bg-black/60 backdrop-blur-xl rounded-3xl p-8 w-96 text-center border border-white/10">
                      <div className="relative inline-block mb-6">
                        <Avatar className="w-28 h-28">
                          <AvatarImage src={profile.imageUrl} alt={profile.name} />
                          <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white text-3xl">
                            {profile.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute bottom-0 right-0 bg-white rounded-full p-2.5">
                          <Lock className="w-6 h-6 text-black" />
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-3">Unlock to view</h3>
                      
                      <p className="text-white/70 mb-6 flex items-center justify-center gap-2">
                        <span>📷</span>
                        {profilePhotos.length} {profilePhotos.length === 1 ? 'Image' : 'Images'}
                      </p>

                      {profile.blurLockType === 'price' && profile.unlockPrice && (
                        <Button 
                          className="w-full bg-white text-black hover:bg-white/90 h-12 text-base font-semibold rounded-full"
                          onClick={() => unlockMutation.mutate()}
                          disabled={unlockMutation.isPending}
                          data-testid="button-unlock-photos"
                        >
                          {unlockMutation.isPending ? 'Unlocking...' : 'View image'}
                        </Button>
                      )}
                      
                      {profile.blurLockType === 'everyone' && (
                        <Button 
                          className="w-full bg-white text-black hover:bg-white/90 h-12 text-base font-semibold rounded-full"
                          onClick={() => {
                            setLightboxIndex(null);
                            document.getElementById('contact-tab')?.click();
                          }}
                          data-testid="button-contact-unlock"
                        >
                          View image
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Navigation Bar - Instagram Style */}
              <div className="absolute bottom-0 left-0 right-0 z-50 bg-black border-t border-white/10">
                <div className="flex items-center justify-between px-6 py-4">
                  {/* Image counter - always show */}
                  <div className="text-white/60 text-sm">
                    {lightboxIndex + 1} / {profilePhotos.length}
                  </div>
                  
                  {/* Contact button - only when unlocked */}
                  {!shouldBlurPhotos() && profile.phoneNumber && (
                    <Button 
                      className="bg-white text-black hover:bg-white/90 font-semibold rounded-full px-6"
                      onClick={() => window.open(`tel:${profile.phoneNumber}`, '_self')}
                      data-testid="button-contact-cta"
                    >
                      Contact
                    </Button>
                  )}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Share Dialog */}
        <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share Profile</DialogTitle>
              <DialogDescription>Copy the link below to share this profile</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <code className="flex-1 text-sm break-all">
                  {typeof window !== 'undefined' ? window.location.href : ''}
                </code>
                <Button
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast({ title: "Link copied to clipboard!" });
                    setShowShareDialog(false);
                  }}
                  data-testid="button-copy-link"
                >
                  Copy
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Gift Dialog */}
        {profile.ownerUserId && (
          <GiftDialog
            open={showGiftDialog}
            onOpenChange={setShowGiftDialog}
            creatorId={parseInt(profile.ownerUserId)}
            creatorName={profile.name}
          />
        )}
      </div>
    </div>
  );
}
