import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Crown, ShieldCheck, LogOut, User, Shield } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

export default function Header() {
  const { user, isAuthenticated } = useAuth();
  const [location] = useLocation();

  const isExclusiveSection = location.startsWith('/exclusive');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer hover-elevate px-3 py-1.5 rounded-md" data-testid="link-home">
              <Crown className="w-6 h-6 text-primary" />
              <span className="font-serif text-xl font-bold">Elite Companions</span>
            </div>
          </Link>

          {/* Navigation Tabs */}
          {isAuthenticated && user && (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/">
                <Button
                  variant={!isExclusiveSection ? "default" : "ghost"}
                  size="default"
                  data-testid="button-public-section"
                >
                  Public Directory
                </Button>
              </Link>
              
              {user.isVerified && (
                <Link href="/exclusive">
                  <Button
                    variant={isExclusiveSection ? "default" : "ghost"}
                    size="default"
                    className="gap-2"
                    data-testid="button-exclusive-section"
                  >
                    <Crown className="w-4 h-4" />
                    Exclusive Access
                  </Button>
                </Link>
              )}
            </div>
          )}

          {/* User Menu */}
          <div className="flex items-center gap-3">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative" data-testid="button-user-menu">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'User'} />
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400 text-white font-bold text-xs">
                        {user.firstName?.[0] || user.email?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    {user.isVerified && (
                      <div className="absolute -bottom-1 -right-1 bg-verified rounded-full p-0.5">
                        <ShieldCheck className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-semibold" data-testid="text-user-name">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid="text-user-email">
                      {user.email}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {user.isVerified && (
                        <Badge variant="outline" className="text-xs gap-1">
                          <ShieldCheck className="w-3 h-3" />
                          Verified
                        </Badge>
                      )}
                      {user.isAdmin && (
                        <Badge variant="outline" className="text-xs gap-1">
                          <Shield className="w-3 h-3" />
                          Admin
                        </Badge>
                      )}
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  
                  {!user.isVerified && (
                    <Link href="/verify">
                      <DropdownMenuItem data-testid="link-verify-account">
                        <ShieldCheck className="w-4 h-4 mr-2" />
                        Get Verified
                      </DropdownMenuItem>
                    </Link>
                  )}
                  
                  {user.isAdmin && (
                    <Link href="/admin">
                      <DropdownMenuItem data-testid="link-admin-dashboard">
                        <Shield className="w-4 h-4 mr-2" />
                        Admin Dashboard
                      </DropdownMenuItem>
                    </Link>
                  )}
                  
                  <Link href="/reviews">
                    <DropdownMenuItem data-testid="link-reviews">
                      <User className="w-4 h-4 mr-2" />
                      My Reviews
                    </DropdownMenuItem>
                  </Link>
                  
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem
                    onClick={() => window.location.href = '/api/logout'}
                    data-testid="button-logout"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={() => window.location.href = '/api/login'} data-testid="button-login">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
