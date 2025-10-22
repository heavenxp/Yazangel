import { ChevronLeft, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import YachtingHeader from "@/components/YachtingHeader";
import { useAuth } from "@/hooks/useAuth";

export default function CreatorSignup() {
  const { user } = useAuth();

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

        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Shield className="w-6 h-6" />
          Become a Creator
        </h1>
        <p className="text-muted-foreground mb-6">
          Start earning and connect with your audience
        </p>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Star className="w-4 h-4 text-yellow-500" />
                Creator Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Create Your Profile</p>
                    <p className="text-xs text-muted-foreground">Build a stunning profile to showcase yourself</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Connect with Clients</p>
                    <p className="text-xs text-muted-foreground">Reach a global audience</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Manage Your Business</p>
                    <p className="text-xs text-muted-foreground">Full control over your schedule and rates</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-xs">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Get Verified</p>
                    <p className="text-xs text-muted-foreground">Stand out with a verified badge</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ready to Start?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Creator features are currently being developed. Soon you'll be able to create your profile and start connecting with clients.
              </p>
              <Button 
                className="w-full bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
                disabled
                data-testid="button-create-profile"
              >
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
