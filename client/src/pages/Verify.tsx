import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Upload, CheckCircle, Clock, XCircle } from "lucide-react";
import type { VerificationRequest } from "@shared/schema";

export default function Verify() {
  const { user, isLoading: isAuthLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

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

  const { data: verificationRequest } = useQuery<VerificationRequest>({
    queryKey: ['/api/verification/status'],
    enabled: isAuthenticated,
  });

  const uploadMutation = useMutation({
    mutationFn: async (documentUrl: string) => {
      return await apiRequest('POST', '/api/verification/submit', { documentUrl });
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Your verification request has been submitted successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/verification/status'] });
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      setFile(null);
      setUploadProgress(0);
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
        description: error.message || "Failed to submit verification request.",
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: "No File Selected",
        description: "Please select a document to upload.",
        variant: "destructive",
      });
      return;
    }

    // Simulate file upload progress (in real app, you'd upload to storage service)
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    // For demo purposes, we'll use a placeholder URL
    // In production, you'd upload to a file storage service and get the URL
    setTimeout(() => {
      uploadMutation.mutate(`/uploads/verification-${Date.now()}-${file.name}`);
    }, 1200);
  };

  if (user?.isVerified) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl py-12">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-verified/10 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-verified" />
              </div>
              <CardTitle className="font-serif text-3xl mb-2">You're Verified!</CardTitle>
              <CardDescription className="text-base">
                Your account is verified. You now have access to exclusive features and profiles.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" size="lg" onClick={() => window.location.href = '/exclusive'} data-testid="button-access-exclusive">
                Access Exclusive Profiles
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const statusConfig = {
    pending: {
      icon: <Clock className="w-10 h-10 text-chart-2" />,
      title: "Verification Pending",
      description: "Your verification request is being reviewed by our team. This usually takes 24-48 hours.",
      badge: <Badge className="bg-chart-2 text-white">Pending Review</Badge>,
    },
    approved: {
      icon: <CheckCircle className="w-10 h-10 text-verified" />,
      title: "Verification Approved",
      description: "Your verification has been approved! You now have access to exclusive features.",
      badge: <Badge className="bg-verified text-white">Approved</Badge>,
    },
    rejected: {
      icon: <XCircle className="w-10 h-10 text-destructive" />,
      title: "Verification Rejected",
      description: verificationRequest?.rejectionReason || "Your verification request was rejected. Please submit a new request with valid documents.",
      badge: <Badge variant="destructive">Rejected</Badge>,
    },
  };

  const currentStatus = verificationRequest?.status as keyof typeof statusConfig;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl py-12">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl font-bold mb-3">Account Verification</h1>
          <p className="text-muted-foreground text-lg">
            Get verified to unlock exclusive profiles and features
          </p>
        </div>

        {verificationRequest && currentStatus !== 'rejected' ? (
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                {statusConfig[currentStatus].icon}
              </div>
              <div className="flex justify-center mb-2">
                {statusConfig[currentStatus].badge}
              </div>
              <CardTitle className="font-serif text-3xl mb-2">
                {statusConfig[currentStatus].title}
              </CardTitle>
              <CardDescription className="text-base">
                {statusConfig[currentStatus].description}
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Upload Verification Document</CardTitle>
              <CardDescription>
                Upload a valid government-issued ID or verification document. Supported formats: JPG, PNG, PDF (max 10MB)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="document">Verification Document</Label>
                <Input
                  id="document"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  disabled={uploadMutation.isPending}
                  data-testid="input-verification-document"
                />
                {file && (
                  <p className="text-sm text-muted-foreground" data-testid="text-selected-file">
                    Selected: {file.name}
                  </p>
                )}
              </div>

              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="space-y-2">
                  <Label>Upload Progress</Label>
                  <Progress value={uploadProgress} />
                </div>
              )}

              <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-verified" />
                  What We Accept
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-verified mt-0.5">✓</span>
                    <span>Government-issued photo ID (Driver's License, Passport, ID Card)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-verified mt-0.5">✓</span>
                    <span>Clear, high-quality image or scan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-verified mt-0.5">✓</span>
                    <span>All information must be clearly visible</span>
                  </li>
                </ul>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!file || uploadMutation.isPending}
                className="w-full"
                size="lg"
                data-testid="button-submit-verification"
              >
                {uploadMutation.isPending ? (
                  <>
                    <Upload className="w-5 h-5 mr-2 animate-pulse" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 mr-2" />
                    Submit for Verification
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
