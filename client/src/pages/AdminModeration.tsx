import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function AdminModeration() {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [reviewNotes, setReviewNotes] = useState("");
  const { toast } = useToast();

  const { data: queue = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/admin/moderation/queue"],
  });

  const reviewMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return apiRequest("PATCH", `/api/admin/moderation/queue/${id}`, {
        status,
        reviewNotes,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/moderation/queue"] });
      setSelectedItem(null);
      setReviewNotes("");
      toast({
        title: "Review submitted",
        description: "Moderation decision has been recorded",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit review",
        variant: "destructive",
      });
    },
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'destructive';
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      default:
        return 'secondary';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin">
          <Button variant="ghost" size="icon" data-testid="button-back-to-admin">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold" data-testid="heading-moderation-queue">Content Moderation Queue</h1>
          <p className="text-muted-foreground">Review AI-flagged content for policy violations</p>
        </div>
      </div>

      {queue.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <CheckCircle className="w-12 h-12 mx-auto text-green-500" />
              <p className="text-lg font-medium">All Clear!</p>
              <p className="text-sm text-muted-foreground">No content awaiting moderation</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Flagged Items ({queue.length})</h2>
            {queue.map((item: any) => (
              <Card
                key={item.id}
                className={`cursor-pointer hover-elevate ${selectedItem?.id === item.id ? 'border-primary' : ''}`}
                onClick={() => setSelectedItem(item)}
                data-testid={`card-queue-item-${item.id}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-sm">{item.contentType}</CardTitle>
                    <Badge variant={getSeverityColor(item.severity)} data-testid={`badge-severity-${item.id}`}>
                      {item.severity}
                    </Badge>
                  </div>
                  <CardDescription>{item.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm line-clamp-2">{item.content}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <AlertCircle className="w-3 h-3" />
                    Score: {(item.aiScore * 100).toFixed(1)}%
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedItem ? (
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Review Content</CardTitle>
                <CardDescription>
                  {selectedItem.contentType} flagged for {selectedItem.category}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Content</h3>
                  <div className="p-3 bg-muted rounded-md">
                    <p className="text-sm whitespace-pre-wrap">{selectedItem.content}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Severity:</span>
                    <p className="font-medium">{selectedItem.severity}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">AI Score:</span>
                    <p className="font-medium">{(selectedItem.aiScore * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Category:</span>
                    <p className="font-medium">{selectedItem.category}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">User:</span>
                    <p className="font-medium">@{selectedItem.user?.username || 'Unknown'}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Review Notes</label>
                  <Textarea
                    placeholder="Add notes about your decision..."
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    className="mt-2"
                    data-testid="textarea-review-notes"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => reviewMutation.mutate({ id: selectedItem.id, status: 'approved' })}
                    disabled={reviewMutation.isPending}
                    data-testid="button-approve"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => reviewMutation.mutate({ id: selectedItem.id, status: 'removed' })}
                    disabled={reviewMutation.isPending}
                    data-testid="button-remove"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-6">
                <div className="text-center text-muted-foreground">
                  <p>Select an item to review</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
