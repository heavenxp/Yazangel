import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, UserPlus, Mail, Sparkles } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-2">
            Welcome to Yachting
          </h1>
          <p className="text-muted-foreground">
            Your premium companion directory platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Login Card */}
          <Card className="hover-elevate">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Access your existing account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Sign in to browse profiles, manage favorites, and access exclusive content.
              </p>
              <Button
                className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 border-0"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-login-existing"
              >
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </CardContent>
          </Card>

          {/* Create Account Card */}
          <Card className="hover-elevate">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <UserPlus className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Create Account</CardTitle>
              <CardDescription>
                Join as a user or escort creator
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold mb-1">For Users</h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    Browse profiles, leave reviews, and connect with companions
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-signup-user"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Sign Up as User
                  </Button>
                </div>

                <div className="pt-3 border-t">
                  <h3 className="text-sm font-semibold mb-1 flex items-center gap-2">
                    For Escort Creators
                    <Sparkles className="w-4 h-4 text-primary" />
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    Create your profile, get verified, and reach premium clients
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-signup-creator"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Sign Up as Creator
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Already Got Account - Contact Us */}
        <Card className="mt-6 hover-elevate">
          <CardContent className="pt-6">
            <div className="text-center space-y-3">
              <Mail className="w-8 h-8 text-primary mx-auto" />
              <h3 className="font-semibold">Already got an account?</h3>
              <p className="text-sm text-muted-foreground">
                Having trouble accessing your account? Our support team is here to help.
              </p>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/contact'}
                data-testid="button-contact-us"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Button
            variant="ghost"
            onClick={() => window.location.href = '/'}
            data-testid="button-back-home"
          >
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
