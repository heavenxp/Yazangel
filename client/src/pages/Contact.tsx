import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Phone, ArrowLeft } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-2">
            Contact Us
          </h1>
          <p className="text-muted-foreground">
            We're here to help with your account and any questions
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Get in Touch</CardTitle>
            <CardDescription>
              Multiple ways to reach our support team
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Email Support */}
            <div className="space-y-3">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Email Support</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Send us an email and we'll get back to you within 24 hours
                  </p>
                  <a
                    href="mailto:support@yachting.example.com"
                    className="text-primary hover:underline text-sm font-medium"
                    data-testid="link-email-support"
                  >
                    support@yachting.example.com
                  </a>
                </div>
              </div>
            </div>

            {/* Account Issues */}
            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Account Issues</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    For account access problems or verification support
                  </p>
                  <a
                    href="mailto:accounts@yachting.example.com"
                    className="text-primary hover:underline text-sm font-medium"
                    data-testid="link-email-accounts"
                  >
                    accounts@yachting.example.com
                  </a>
                </div>
              </div>
            </div>

            {/* Creator Support */}
            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Creator Support</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Dedicated support for escort creators and profile management
                  </p>
                  <a
                    href="mailto:creators@yachting.example.com"
                    className="text-primary hover:underline text-sm font-medium"
                    data-testid="link-email-creators"
                  >
                    creators@yachting.example.com
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time Notice */}
            <div className="bg-muted/50 rounded-lg p-4 mt-6">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Response Time:</strong> Our support team typically responds within 24 hours during business days. For urgent account issues, please include "URGENT" in your email subject line.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6 space-x-3">
          <Button
            variant="ghost"
            onClick={() => window.location.href = '/login'}
            data-testid="button-back-login"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Button>
          <Button
            variant="ghost"
            onClick={() => window.location.href = '/'}
            data-testid="button-back-home"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
