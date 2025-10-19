import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Sparkles, LogIn } from "lucide-react";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-2">
            Join Yachting
          </h1>
          <p className="text-muted-foreground">
            Choose your account type
          </p>
        </div>

        <div className="space-y-4">
          {/* User Account */}
          <Card className="hover-elevate">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>User Account</CardTitle>
              <CardDescription>
                For browsing and connecting with companions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Browse all profiles</li>
                <li>• Save favorites</li>
                <li>• Leave reviews</li>
                <li>• Message companions</li>
              </ul>
              <Button
                className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 border-0"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-signup-user"
              >
                <User className="w-4 h-4 mr-2" />
                Sign Up as User
              </Button>
            </CardContent>
          </Card>

          {/* Creator Account */}
          <Card className="hover-elevate border-primary/50">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="flex items-center gap-2">
                Creator Account
                <Sparkles className="w-4 h-4 text-primary" />
              </CardTitle>
              <CardDescription>
                For escorts and companion service providers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Create your profile</li>
                <li>• Upload photos & services</li>
                <li>• Get verified status</li>
                <li>• Reach premium clients</li>
              </ul>
              <Button
                className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 border-0"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-signup-creator"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Sign Up as Creator
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-6 space-y-3">
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-2 text-muted-foreground">Already have an account?</span>
            </div>
          </div>
          
          <Button
            variant="outline"
            className="w-full"
            onClick={() => window.location.href = '/login'}
            data-testid="button-go-login"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Sign In
          </Button>

          <div className="pt-2">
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
    </div>
  );
}
