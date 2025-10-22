import { useQuery } from "@tanstack/react-query";
import { Heart, MessageCircle, Bookmark, MoreHorizontal, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import YachtingHeader from "@/components/YachtingHeader";
import type { Profile, Post as PostType } from "@shared/schema";

export default function UserFeed() {
  const { data: user } = useQuery<any>({ 
    queryKey: ['/api/auth/user'],
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
  const { data: following, isLoading: followingLoading } = useQuery<Profile[]>({
    queryKey: ['/api/following'],
    enabled: !!user,
    staleTime: 2 * 60 * 1000, // Cache for 2 minutes
  });
  const { data: feedPosts, isLoading: postsLoading } = useQuery<(PostType & { user?: any })[]>({
    queryKey: ['/api/posts/feed'],
    enabled: !!user,
    staleTime: 1 * 60 * 1000, // Cache for 1 minute
  });

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      {/* Instagram-style centered feed */}
      <div className="max-w-[630px] mx-auto px-0 md:px-4 pt-6">
        
        {!user ? (
          // Not logged in - show login prompt
          <Card className="p-12 text-center mx-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-pink-500/20 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-10 h-10 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Login to See Your Feed</h3>
            <p className="text-muted-foreground mb-6" data-testid="text-please-login">
              Follow escorts and see their stories and posts here
            </p>
            <Button
              onClick={() => window.location.href = '/api/login'}
              className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
              data-testid="button-login"
            >
              Log In
            </Button>
          </Card>
        ) : (
          <>
            {/* Stories Section - Yachting Style */}
            <div className="mb-6 px-4 md:px-0">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">Following</h2>
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {followingLoading ? (
                  [...Array(8)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 min-w-[70px]">
                      <Skeleton className="w-16 h-16 rounded-full" />
                      <Skeleton className="h-3 w-14" />
                    </div>
                  ))
                ) : following && following.length > 0 ? (
                  following.slice(0, 10).map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => window.location.href = `/profile/${profile.id}`}
                      className="flex flex-col items-center gap-2 min-w-[70px] hover-elevate active-elevate-2 rounded-lg transition-all"
                      data-testid={`story-${profile.id}`}
                    >
                      <div className="relative">
                        {/* Gradient border like main page */}
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary via-pink-500 to-yellow-400 p-[2px]">
                          <div className="w-full h-full rounded-full bg-background p-[2px]">
                            <Avatar className="w-full h-full">
                              <AvatarImage src={profile.imageUrl} alt={profile.name} />
                              <AvatarFallback className="bg-muted text-xs">
                                {profile.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                          </div>
                        </div>
                        {profile.isOnline && (
                          <div className="absolute bottom-0 right-0 w-4 h-4 bg-online rounded-full border-2 border-background" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate w-full text-center">
                        {profile.name.split(' ')[0]}
                      </p>
                    </button>
                  ))
                ) : (
                  <div className="w-full text-center py-8">
                    <p className="text-muted-foreground text-sm mb-4" data-testid="text-no-stories">
                      Follow escorts to see their stories here
                    </p>
                    <Button
                      onClick={() => window.location.href = '/feed'}
                      size="sm"
                      className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
                      data-testid="button-explore-from-stories"
                    >
                      Explore Profiles
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Posts Feed - Yachting Style */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4 px-4 md:px-0">
                <MessageCircle className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">Latest Posts</h2>
              </div>

              {postsLoading ? (
                [...Array(3)].map((_, i) => (
                  <Card key={i} className="overflow-hidden border-0 md:border md:rounded-lg bg-card">
                    <div className="flex items-center gap-3 p-4">
                      <Skeleton className="w-10 h-10 rounded-full" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="w-full aspect-square" />
                    <div className="p-4 space-y-3">
                      <div className="flex gap-4">
                        <Skeleton className="w-6 h-6" />
                        <Skeleton className="w-6 h-6" />
                        <Skeleton className="w-6 h-6" />
                      </div>
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </Card>
                ))
              ) : feedPosts && feedPosts.length > 0 ? (
                feedPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden border-0 md:border md:rounded-lg bg-card hover-elevate transition-all" data-testid={`post-${post.id}`}>
                    {/* Post Header */}
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 ring-2 ring-primary/20">
                          <AvatarImage src={post.user?.profileImageUrl} alt={post.user?.firstName || 'User'} />
                          <AvatarFallback className="bg-gradient-to-br from-primary/20 to-pink-500/20 text-xs">
                            {post.user?.firstName?.[0] || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-sm" data-testid={`text-author-${post.id}`}>
                            {post.user?.firstName} {post.user?.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-5 h-5" />
                      </Button>
                    </div>

                    {/* Post Image */}
                    {post.imageUrl && (
                      <div className="relative">
                        <img
                          src={post.imageUrl}
                          alt="Post"
                          className="w-full aspect-square object-cover"
                          data-testid={`img-post-${post.id}`}
                        />
                      </div>
                    )}

                    {/* Post Actions */}
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-4">
                          <button className="hover-elevate active-elevate-2 rounded-full p-1 transition-all" data-testid={`button-like-${post.id}`}>
                            <Heart className="w-6 h-6 text-primary" />
                          </button>
                          <button className="hover-elevate active-elevate-2 rounded-full p-1 transition-all" data-testid={`button-comment-${post.id}`}>
                            <MessageCircle className="w-6 h-6" />
                          </button>
                        </div>
                        <button className="hover-elevate active-elevate-2 rounded-full p-1 transition-all" data-testid={`button-save-${post.id}`}>
                          <Bookmark className="w-6 h-6" />
                        </button>
                      </div>

                      {/* Post Caption */}
                      <div>
                        <p className="text-sm leading-relaxed" data-testid={`text-content-${post.id}`}>
                          <span className="font-semibold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent mr-2">
                            {post.user?.firstName}
                          </span>
                          {post.content}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <Card className="p-12 text-center border-0 md:border md:rounded-lg bg-card">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-pink-500/20 flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No posts yet</h3>
                  <p className="text-muted-foreground mb-6" data-testid="text-no-posts">
                    Follow escorts to see their posts in your feed
                  </p>
                  <Button
                    onClick={() => window.location.href = '/feed'}
                    className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
                    data-testid="button-explore-profiles"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Explore Profiles
                  </Button>
                </Card>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
