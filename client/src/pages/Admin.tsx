import { useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Shield, CheckCircle, XCircle, FileText, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import type { VerificationRequest, User } from "@shared/schema";
import { useState } from "react";
import { Link } from "wouter";

export default function Admin() {
  const { user, isLoading: isAuthLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [rejectionReason, setRejectionReason] = useState("");
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isAuthLoading, toast]);

  const { data: requests = [], isLoading } = useQuery<(VerificationRequest & { user?: User })[]>({
    queryKey: ['/api/admin/verification-requests'],
    enabled: isAuthenticated && !!user?.isAdmin,
  });

  const approveMutation = useMutation({
    mutationFn: async (requestId: string) => {
      return await apiRequest('POST', `/api/admin/verification-requests/${requestId}/approve`, {});
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Verification request approved successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/verification-requests'] });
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
        description: error.message || "Failed to approve request.",
        variant: "destructive",
      });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ requestId, reason }: { requestId: string; reason: string }) => {
      return await apiRequest('POST', `/api/admin/verification-requests/${requestId}/reject`, { reason });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Verification request rejected.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/verification-requests'] });
      setRejectionReason("");
      setSelectedRequestId(null);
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
        description: error.message || "Failed to reject request.",
        variant: "destructive",
      });
    },
  });

  const handleReject = (requestId: string) => {
    if (!rejectionReason.trim()) {
      toast({
        title: "Rejection Reason Required",
        description: "Please provide a reason for rejection.",
        variant: "destructive",
      });
      return;
    }
    rejectMutation.mutate({ requestId, reason: rejectionReason.trim() });
  };

  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
          <Card>
            <CardContent className="p-12 text-center">
              <Shield className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="font-serif text-2xl font-bold mb-2">Access Denied</h2>
              <p className="text-muted-foreground">You do not have admin permissions.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const processedRequests = requests.filter(r => r.status !== 'pending');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
        <Link href="/admin">
          <Button
            variant="ghost"
            className="mb-4"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin
          </Button>
        </Link>
        
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="font-serif text-4xl font-bold">Creator Applications</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Manage verification requests and user approvals
          </p>
        </div>

        {/* Pending Requests */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-4">
            Pending Requests ({pendingRequests.length})
          </h2>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-48" />
              ))}
            </div>
          ) : pendingRequests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No pending verification requests
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4" data-testid="list-pending-requests">
              {pendingRequests.map(request => (
                <Card key={request.id} data-testid={`card-request-${request.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={request.user?.profileImageUrl || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary text-lg">
                          {request.user?.firstName?.[0] || request.user?.email?.[0] || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <div>
                            <h3 className="font-semibold text-lg" data-testid={`text-user-name-${request.id}`}>
                              {request.user?.firstName} {request.user?.lastName}
                            </h3>
                            <p className="text-sm text-muted-foreground" data-testid={`text-user-email-${request.id}`}>
                              {request.user?.email}
                            </p>
                          </div>
                          <Badge className="bg-chart-2 text-white">Pending</Badge>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">
                          Submitted: {format(new Date(request.createdAt), 'MMM d, yyyy h:mm a')}
                        </p>

                        <div className="mb-4">
                          <a
                            href={request.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary hover:underline"
                            data-testid={`link-document-${request.id}`}
                          >
                            <FileText className="w-4 h-4" />
                            View Document
                          </a>
                        </div>

                        {selectedRequestId === request.id ? (
                          <div className="space-y-3">
                            <div>
                              <Label htmlFor={`reason-${request.id}`}>Rejection Reason</Label>
                              <Textarea
                                id={`reason-${request.id}`}
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                placeholder="Explain why this request is being rejected..."
                                rows={3}
                                className="mt-2"
                                data-testid={`textarea-rejection-reason-${request.id}`}
                              />
                            </div>
                            <div className="flex gap-2">
                              <Button
                                onClick={() => handleReject(request.id)}
                                variant="destructive"
                                disabled={rejectMutation.isPending}
                                data-testid={`button-confirm-reject-${request.id}`}
                              >
                                Confirm Rejection
                              </Button>
                              <Button
                                onClick={() => {
                                  setSelectedRequestId(null);
                                  setRejectionReason("");
                                }}
                                variant="outline"
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              onClick={() => approveMutation.mutate(request.id)}
                              disabled={approveMutation.isPending}
                              className="gap-2"
                              data-testid={`button-approve-${request.id}`}
                            >
                              <CheckCircle className="w-4 h-4" />
                              Approve
                            </Button>
                            <Button
                              onClick={() => setSelectedRequestId(request.id)}
                              variant="destructive"
                              className="gap-2"
                              data-testid={`button-reject-${request.id}`}
                            >
                              <XCircle className="w-4 h-4" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Processed Requests */}
        <div>
          <h2 className="font-serif text-2xl font-bold mb-4">
            Processed Requests ({processedRequests.length})
          </h2>
          {processedRequests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No processed requests yet
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {processedRequests.map(request => (
                <Card key={request.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={request.user?.profileImageUrl || undefined} />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {request.user?.firstName?.[0] || request.user?.email?.[0] || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">
                            {request.user?.firstName} {request.user?.lastName}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {request.user?.email}
                          </p>
                        </div>
                      </div>
                      <Badge className={request.status === 'approved' ? 'bg-verified text-white' : ''} variant={request.status === 'rejected' ? 'destructive' : 'default'}>
                        {request.status === 'approved' ? 'Approved' : 'Rejected'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
