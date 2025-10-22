import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { MessageCircle, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import YachtingHeader from "@/components/YachtingHeader";
import { Link } from "wouter";

export default function Messages() {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-pink-500/20 flex items-center justify-center">
                <MessageCircle className="w-10 h-10 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-3">Login Required</h1>
            <p className="text-muted-foreground mb-6">
              Please log in to view your messages
            </p>
            <Button 
              onClick={() => window.location.href = "/api/login"}
              className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
              data-testid="button-login"
            >
              Log In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <MessageCircle className="w-8 h-8 text-primary" />
            Messages
          </h1>
          <p className="text-muted-foreground">Your conversations</p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search messages..."
              className="pl-10"
              data-testid="input-search-messages"
            />
          </div>
        </div>

        {/* Empty State - Messages coming soon */}
        <Card className="p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-pink-500/20 flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-10 h-10 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Messages Coming Soon</h3>
          <p className="text-muted-foreground mb-6" data-testid="text-no-messages">
            Direct messaging feature will be available soon. You'll be able to chat with creators and other members.
          </p>
          <Link href="/feed">
            <Button
              className="bg-gradient-to-r from-primary via-pink-500 to-yellow-400 text-white"
              data-testid="button-browse"
            >
              Browse Profiles
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  );
}
