import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Post, Comment, User } from "@shared/schema";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  MessageCircle,
  Send,
  MapPin,
  Clock,
  DollarSign,
  Trash2,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface PostCardProps {
  post: Post & { user?: User };
  currentUserId?: string;
  showComments?: boolean;
}

export function PostCard({ post, currentUserId, showComments = true }: PostCardProps) {
  const [commentText, setCommentText] = useState("");
  const [showCommentsSection, setShowCommentsSection] = useState(false);
  const { toast } = useToast();

  const { data: isLiked, refetch: refetchLiked } = useQuery<{ liked: boolean }>({
    queryKey: [`/api/posts/${post.id}/liked`],
    enabled: !!currentUserId,
  });

  const { data: comments = [] } = useQuery<(Comment & { user?: User })[]>({
    queryKey: [`/api/posts/${post.id}/comments`],
    enabled: showCommentsSection && showComments,
  });

  const likeMutation = useMutation({
    mutationFn: () =>
      apiRequest(`/api/posts/${post.id}/like`, {
        method: "POST",
      }),
    onSuccess: () => {
      refetchLiked();
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
      queryClient.invalidateQueries({ queryKey: [`/api/posts/user/${post.userId}`] });
    },
  });

  const commentMutation = useMutation({
    mutationFn: (content: string) =>
      apiRequest("/api/comments", {
        method: "POST",
        body: JSON.stringify({
          postId: post.id,
          content,
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/posts/${post.id}/comments`] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
      setCommentText("");
      toast({
        title: "Comment added",
        description: "Your comment has been posted",
      });
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: () =>
      apiRequest(`/api/posts/${post.id}`, {
        method: "DELETE",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
      queryClient.invalidateQueries({ queryKey: [`/api/posts/user/${post.userId}`] });
      toast({
        title: "Post deleted",
        description: "Your post has been removed",
      });
    },
  });

  const handleLike = () => {
    if (currentUserId) {
      likeMutation.mutate();
    }
  };

  const handleComment = () => {
    if (commentText.trim() && currentUserId) {
      commentMutation.mutate(commentText);
    }
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this post?")) {
      deletePostMutation.mutate();
    }
  };

  const isServicePost = post.serviceType || post.price || post.availability;

  return (
    <Card className="w-full" data-testid={`card-post-${post.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-start gap-3 flex-1">
          <Avatar className="w-10 h-10">
            <AvatarImage src={post.user?.profileImageUrl || undefined} />
            <AvatarFallback className="bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400 text-white font-bold text-sm">
              {post.user?.firstName?.[0]}
              {post.user?.lastName?.[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold text-sm" data-testid={`text-post-author-${post.id}`}>
                {post.user?.firstName} {post.user?.lastName}
              </p>
              {isServicePost && (
                <Badge variant="secondary" className="text-xs">
                  Service Offering
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        {currentUserId === post.userId && (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleDelete}
            disabled={deletePostMutation.isPending}
            data-testid={`button-delete-post-${post.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm whitespace-pre-wrap" data-testid={`text-post-content-${post.id}`}>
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

        {isServicePost && (
          <div className="grid grid-cols-2 gap-2 p-3 bg-muted/50 rounded-md">
            {post.serviceType && (
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {post.serviceType}
                </Badge>
              </div>
            )}
            {post.price && (
              <div className="flex items-center gap-1 text-sm">
                <DollarSign className="w-3 h-3" />
                <span className="font-semibold">${post.price}/hr</span>
              </div>
            )}
            {post.availability && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {post.availability}
              </div>
            )}
            {post.duration && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {post.duration}
              </div>
            )}
            {post.location && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground col-span-2">
                <MapPin className="w-3 h-3" />
                {post.location}
              </div>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-3">
        <div className="flex items-center gap-4 w-full">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            disabled={!currentUserId}
            className="gap-2"
            data-testid={`button-like-post-${post.id}`}
          >
            <Heart
              className={`w-4 h-4 ${isLiked?.liked ? "fill-red-500 text-red-500" : ""}`}
            />
            {post.likeCount || 0}
          </Button>
          {showComments && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCommentsSection(!showCommentsSection)}
              className="gap-2"
              data-testid={`button-comments-post-${post.id}`}
            >
              <MessageCircle className="w-4 h-4" />
              {post.commentCount || 0}
            </Button>
          )}
        </div>

        {showCommentsSection && showComments && (
          <div className="w-full space-y-3">
            {currentUserId && (
              <div className="flex gap-2">
                <Textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  rows={2}
                  data-testid={`input-comment-${post.id}`}
                />
                <Button
                  size="icon"
                  onClick={handleComment}
                  disabled={!commentText.trim() || commentMutation.isPending}
                  data-testid={`button-send-comment-${post.id}`}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            )}

            <div className="space-y-3">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex gap-2 p-3 bg-muted/50 rounded-md"
                  data-testid={`comment-${comment.id}`}
                >
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={comment.user?.profileImageUrl || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400 text-white font-bold text-xs">
                      {comment.user?.firstName?.[0]}
                      {comment.user?.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm">
                        {comment.user?.firstName} {comment.user?.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(comment.createdAt), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                    <p className="text-sm mt-1">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
