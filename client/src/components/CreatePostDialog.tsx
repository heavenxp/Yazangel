import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Plus, Image as ImageIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ObjectUploader } from "./ObjectUploader";

const createPostSchema = z.object({
  content: z.string().min(1, "Content is required").max(5000),
  imageUrl: z.string().url().optional().or(z.literal("")),
  isServicePost: z.boolean().default(false),
  serviceType: z.string().optional(),
  price: z.string().optional(),
  availability: z.string().optional(),
  location: z.string().optional(),
  duration: z.string().optional(),
}).refine(
  (data) => {
    if (data.isServicePost) {
      return (
        data.serviceType &&
        data.price &&
        data.availability &&
        data.duration
      );
    }
    return true;
  },
  {
    message: "Service type, price, availability, and duration are required for service posts",
    path: ["isServicePost"],
  }
);

type CreatePostForm = z.infer<typeof createPostSchema>;

interface CreatePostDialogProps {
  trigger?: React.ReactNode;
}

const SERVICE_TYPES = [
  "Dinner Date",
  "GFE (Girlfriend Experience)",
  "PSE (Pornstar Experience)",
  "Travel Companion",
  "Overnight",
  "Weekend Package",
  "Social Events",
  "Virtual",
  "Other",
];

const AVAILABILITY_OPTIONS = [
  "Available Now",
  "Available Tonight",
  "This Week",
  "This Weekend",
  "By Appointment",
];

const DURATION_OPTIONS = [
  "1 Hour",
  "2 Hours",
  "3 Hours",
  "4 Hours",
  "Overnight (12hrs)",
  "24 Hours",
  "Weekend",
  "Custom",
];

export function CreatePostDialog({ trigger }: CreatePostDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<CreatePostForm>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      content: "",
      imageUrl: "",
      isServicePost: false,
      serviceType: "",
      price: "",
      availability: "",
      location: "",
      duration: "",
    },
  });

  const isServicePost = form.watch("isServicePost");

  const createPostMutation = useMutation({
    mutationFn: async (data: CreatePostForm) => {
      const { isServicePost: _, ...postData } = data;
      
      const payload = {
        content: postData.content,
        imageUrl: postData.imageUrl || null,
        serviceType: isServicePost ? postData.serviceType : null,
        price: isServicePost && postData.price ? parseInt(postData.price, 10) : null,
        availability: isServicePost ? postData.availability : null,
        location: isServicePost ? postData.location : null,
        duration: isServicePost ? postData.duration : null,
      };

      return apiRequest("/api/posts", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts/feed"] });
      toast({
        title: "Post created",
        description: "Your post has been published successfully",
      });
      form.reset();
      setOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to create post",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: CreatePostForm) => {
    createPostMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button data-testid="button-create-post">
            <Plus className="w-4 h-4" />
            Create Post
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create a New Post</DialogTitle>
          <DialogDescription>
            Share an update or advertise your services
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What's on your mind?</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Share your thoughts..."
                      rows={4}
                      data-testid="input-post-content"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image (Optional)</FormLabel>
                  <FormControl>
                    <ObjectUploader
                      onUploadComplete={(url) => field.onChange(url)}
                      currentImageUrl={field.value}
                      buttonText="Upload Image"
                      icon={<ImageIcon className="w-4 h-4" />}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isServicePost"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Service Advertisement</FormLabel>
                    <div className="text-sm text-muted-foreground">
                      Include pricing and availability details
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      data-testid="switch-service-post"
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {isServicePost && (
              <div className="space-y-4 border rounded-lg p-4 bg-muted/50">
                <h3 className="font-medium">Service Details</h3>

                <FormField
                  control={form.control}
                  name="serviceType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Type</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service-type">
                            <SelectValue placeholder="Select service type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {SERVICE_TYPES.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price ($/hour)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          placeholder="300"
                          data-testid="input-service-price"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="availability"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Availability</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-availability">
                            <SelectValue placeholder="Select availability" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {AVAILABILITY_OPTIONS.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-duration">
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {DURATION_OPTIONS.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Los Angeles, CA"
                          data-testid="input-service-location"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                data-testid="button-cancel-post"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createPostMutation.isPending}
                data-testid="button-submit-post"
              >
                {createPostMutation.isPending ? "Publishing..." : "Publish Post"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
