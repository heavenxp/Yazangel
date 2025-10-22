import { ChevronLeft, HelpCircle, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import YachtingHeader from "@/components/YachtingHeader";

export default function Support() {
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

        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <HelpCircle className="w-6 h-6" />
          Help & Support
        </h1>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MessageCircle className="w-4 h-4" />
                Contact Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Need help? Our support team is here to assist you.
              </p>
              <Button className="w-full bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white">
                <Mail className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-medium mb-1">How do I become a creator?</h3>
                <p className="text-sm text-muted-foreground">
                  Go to Settings → Become a Creator to start your creator journey.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-1">How does verification work?</h3>
                <p className="text-sm text-muted-foreground">
                  Verified badges are granted to creators who complete our verification process.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-1">What payment methods are accepted?</h3>
                <p className="text-sm text-muted-foreground">
                  Payment features are coming soon. Stay tuned!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
