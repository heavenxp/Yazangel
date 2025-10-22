import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronLeft, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import YachtingHeader from "@/components/YachtingHeader";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";

const formSchema = z.object({
  why: z.string().min(20, "Please explain in at least 20 characters"),
  country: z.string().min(2, "Country is required"),
  city: z.string().min(2, "City is required"),
  bio: z.string().min(50, "Bio must be at least 50 characters"),
  age: z.number().min(18, "Must be 18 or older"),
  services: z.string().min(1, "Please list at least one service"),
  phoneNumber: z.string().optional(),
  instagram: z.string().optional(),
  twitter: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CreatorSignup() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  // Check for existing application
  const { data: application, isLoading } = useQuery<any>({
    queryKey: ['/api/creator/application'],
    enabled: !!user,
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      why: "",
      country: "",
      city: "",
      bio: "",
      age: 18,
      services: "",
      phoneNumber: "",
      instagram: "",
      twitter: "",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: FormValues) => {
      const location = `${data.city}, ${data.country}`;
      const socialMedia = {
        instagram: data.instagram || "",
        twitter: data.twitter || "",
      };

      const response = await fetch('/api/creator/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          location,
          services: data.services.split(',').map(s => s.trim()),
          socialMedia,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to submit application');
      }

      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Application submitted!",
        description: "Your application is under review. We'll notify you soon.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/creator/application'] });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Failed to submit",
        description: error.message || "Please try again",
      });
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    await submitMutation.mutateAsync(data);
    setSubmitting(false);
  };

  const handleInstantCreator = async () => {
    try {
      const response = await fetch('/api/dev/make-me-creator', {
        method: 'POST',
        credentials: 'include',
      });
      const data = await response.json();
      toast({
        title: "Success!",
        description: "You are now a creator. Refreshing...",
      });
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed",
        description: "Could not convert to creator",
      });
    }
  };

  if (!isAuthenticated || !user) {
    return (
      <>
        <YachtingHeader />
        <div className="min-h-screen bg-background pb-20 md:pb-0">
          <div className="container mx-auto px-4 py-6 max-w-2xl">
            <p className="text-center text-muted-foreground">Please log in to apply</p>
          </div>
        </div>
      </>
    );
  }

  if (isLoading) {
    return (
      <>
        <YachtingHeader />
        <div className="min-h-screen bg-background pb-20 md:pb-0">
          <div className="container mx-auto px-4 py-6 max-w-2xl">
            <p className="text-center text-muted-foreground">Loading...</p>
          </div>
        </div>
      </>
    );
  }

  // Show status if application exists
  if (application) {
    const statusConfig = {
      pending: {
        icon: Clock,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        title: "Application Under Review",
        description: "Your application is being reviewed by our team. We'll notify you soon!",
      },
      approved: {
        icon: CheckCircle2,
        color: "text-green-500",
        bg: "bg-green-500/10",
        title: "Application Approved!",
        description: "Congratulations! You're now a creator. Set up your profile to start earning.",
      },
      rejected: {
        icon: XCircle,
        color: "text-red-500",
        bg: "bg-red-500/10",
        title: "Application Rejected",
        description: application.rejectionReason || "Your application was not approved at this time.",
      },
    };

    const config = statusConfig[application.status as keyof typeof statusConfig];
    const StatusIcon = config.icon;

    return (
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <YachtingHeader />
        
        <div className="container mx-auto px-4 py-6 max-w-2xl">
          <Button
            variant="ghost"
            onClick={() => window.history.back()}
            className="mb-4"
            data-testid="button-back"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <Card className={config.bg}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <StatusIcon className={`w-12 h-12 ${config.color}`} />
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-2">{config.title}</h2>
                  <p className="text-muted-foreground mb-4">{config.description}</p>
                  
                  {application.status === 'approved' && (
                    <Button onClick={() => setLocation('/creator/dashboard')} data-testid="button-dashboard">
                      Go to Dashboard
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="mb-4"
          data-testid="button-back"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold">Become a Creator</h1>
            <Button
              variant="outline"
              size="sm"
              onClick={handleInstantCreator}
              className="bg-yellow-500/10 border-yellow-500 text-yellow-600 hover:bg-yellow-500/20"
              data-testid="button-dev-instant-creator"
            >
              ⚡ Dev: Instant Creator
            </Button>
          </div>
          <p className="text-muted-foreground">
            Join our platform and start earning from your content. Fill out the application below.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Creator Application</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="why"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-why">Why do you want to join?</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us why you want to become a creator..."
                          {...field}
                          data-testid="input-why"
                        />
                      </FormControl>
                      <FormDescription>
                        Min. 20 characters
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-country">Country</FormLabel>
                        <FormControl>
                          <Input placeholder="USA" {...field} data-testid="input-country" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-city">City</FormLabel>
                        <FormControl>
                          <Input placeholder="New York" {...field} data-testid="input-city" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-age">Age</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="18"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          data-testid="input-age"
                        />
                      </FormControl>
                      <FormDescription>Must be 18 or older</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-bio">Bio</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about yourself..."
                          {...field}
                          data-testid="input-bio"
                        />
                      </FormControl>
                      <FormDescription>
                        Min. 50 characters - This will appear on your profile
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="services"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-services">Services Offered</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="GFE, Dinner, Travel (comma separated)"
                          {...field}
                          data-testid="input-services"
                        />
                      </FormControl>
                      <FormDescription>
                        Separate multiple services with commas
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-phone">Phone Number (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="+1 234 567 8900"
                          {...field}
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-4">
                  <h3 className="font-medium">Social Media (Optional)</h3>
                  
                  <FormField
                    control={form.control}
                    name="instagram"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-instagram">Instagram</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="@username"
                            {...field}
                            data-testid="input-instagram"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="twitter"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-twitter">Twitter/X</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="@username"
                            {...field}
                            data-testid="input-twitter"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-4">
                    <strong>Note:</strong> ID verification is optional. You can upload it later to get a verified badge.
                  </p>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={submitting}
                    data-testid="button-submit"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
