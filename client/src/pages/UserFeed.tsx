import { useQuery } from "@tanstack/react-query";
import { User, MessageCircle, Heart, User as UserIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Profile, Post as PostType } from "@shared/schema";

export default function UserFeed() {
  const { data: user } = useQuery<any>({ queryKey: ['/api/auth/user'] });
  const { data: following, isLoading: followingLoading } = useQuery<Profile[]>({
    queryKey: ['/api/following'],
  });
  const { data: feedPosts, isLoading: postsLoading } = useQuery<(PostType & { user?: any })[]>({
    queryKey: ['/api/posts/feed'],
  });

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground" data-testid="text-please-login">Please log in to view your feed</p>
      </div>
    );
  }

  if (user.userType !== 'regular') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
        <p className="text-muted-foreground" data-testid="text-creators-no-feed">This feed is only for regular users</p>
        <Button
          onClick={() => window.location.href = '/'}
          data-testid="button-go-home"
        >
          Go to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <h1 className="text-2xl font-bold mb-6" data-testid="text-feed-title">Your Feed</h1>

        {/* Following Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2" data-testid="text-following-title">
              <Heart className="w-5 h-5" />
              Following ({following?.length || 0})
            </h2>
          </div>

          {followingLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : following && following.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {following.map((profile) => (
                <button
                  key={profile.id}
                  onClick={() => window.location.href = `/profile/${profile.id}`}
                  className="group relative aspect-square rounded-lg overflow-hidden hover-elevate active-elevate-2 transition-all"
                  data-testid={`card-following-${profile.id}`}
                >
                  <img
                    src={profile.imageUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-white text-sm font-medium truncate" data-testid={`text-name-${profile.id}`}>
                      {profile.name}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-white/70">
                      {profile.isOnline && (
                        <div className="w-2 h-2 rounded-full bg-online" data-testid={`status-${profile.id}`} />
                      )}
                      <span>Online</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <UserIcon className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-muted-foreground mb-4" data-testid="text-no-following">
                You're not following anyone yet
              </p>
              <Button
                onClick={() => window.location.href = '/'}
                data-testid="button-explore"
              >
                Explore Profiles
              </Button>
            </Card>
          )}
        </div>

        {/* Posts Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2" data-testid="text-posts-title">
              <MessageCircle className="w-5 h-5" />
              Latest Posts
            </h2>
          </div>

          {postsLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                  <Skeleton className="h-20 w-full" />
                </Card>
              ))}
            </div>
          ) : feedPosts && feedPosts.length > 0 ? (
            <div className="space-y-4">
              {feedPosts.map((post) => (
                <Card key={post.id} className="p-4" data-testid={`card-post-${post.id}`}>
                  <div className="flex items-center gap-3 mb-3">
                    {post.user?.profileImageUrl ? (
                      <img
                        src={post.user.profileImageUrl}
                        alt={post.user.firstName || 'User'}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <UserIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-sm" data-testid={`text-post-author-${post.id}`}>
                        {post.user?.firstName} {post.user?.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm mb-3" data-testid={`text-post-content-${post.id}`}>
                    {post.content}
                  </p>
                  {post.imageUrl && (
                    <img
                      src={post.imageUrl}
                      alt="Post image"
                      className="w-full rounded-md object-cover max-h-96"
                      data-testid={`img-post-${post.id}`}
                    />
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-muted-foreground" data-testid="text-no-posts">
                No posts yet from people you follow
              </p>
            </Card>
          )}
        </div>

        {/* Messaging Placeholder */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2" data-testid="text-messages-title">
              <MessageCircle className="w-5 h-5" />
              Messages
            </h2>
          </div>
          <Card className="p-8 text-center">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground" data-testid="text-messages-coming-soon">
              Messaging feature coming soon
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
