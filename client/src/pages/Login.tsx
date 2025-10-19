import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, UserPlus, HelpCircle } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-muted-foreground">
            Sign in to your account
          </p>
        </div>

        <Card className="hover-elevate">
          <CardHeader>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <User className="w-6 h-6 text-primary" />
            </div>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Access your account to browse profiles and manage favorites
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 border-0"
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-login-existing"
            >
              <User className="w-4 h-4 mr-2" />
              Sign In with Replit
            </Button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">Don't have an account?</span>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => window.location.href = '/signup'}
              data-testid="button-go-signup"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Create Account
            </Button>
          </CardContent>
        </Card>

        <div className="text-center mt-6 space-y-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.location.href = '/contact'}
            data-testid="button-contact-us"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            Need help? Contact us
          </Button>
          <div>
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
