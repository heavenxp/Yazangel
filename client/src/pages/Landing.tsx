import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShieldCheck, Star, Crown, MapPin, Search } from "lucide-react";
import { Link } from "wouter";

export default function Landing() {
  const cities = [
    "New York", "Los Angeles", "Chicago", "Miami", "Las Vegas",
    "San Francisco", "Boston", "Seattle", "Austin", "Denver"
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-primary" />
              <span className="font-serif text-xl font-bold">Elite Companions</span>
            </div>
            <Button onClick={() => window.location.href = '/api/login'} data-testid="button-signin-hero">
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background to-primary/5 py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent" data-testid="text-hero-title">
              Discover Elite Companions
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8" data-testid="text-hero-subtitle">
              Browse verified, professional profiles in your area. Join our exclusive verified community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" onClick={() => window.location.href = '/api/login'} data-testid="button-get-started">
                <Search className="w-5 h-5 mr-2" />
                Browse Directory
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => window.location.href = '/api/login'} data-testid="button-get-verified-hero">
                <ShieldCheck className="w-5 h-5 mr-2" />
                Get Verified
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-verified/10 flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-verified" />
              </div>
              <h3 className="font-semibold text-xl mb-2">100% Verified</h3>
              <p className="text-muted-foreground">
                All profiles are genuine, real, and verified. No surprises, you get what you see.
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-exclusive/10 flex items-center justify-center">
                <Crown className="w-8 h-8 text-exclusive" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Exclusive Access</h3>
              <p className="text-muted-foreground">
                Get verified to unlock premium profiles and exclusive features unavailable to the public.
              </p>
            </Card>
            
            <Card className="p-6 text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Trusted Reviews</h3>
              <p className="text-muted-foreground">
                Read authentic reviews from verified users. Make informed decisions with confidence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-4">Browse by City</h2>
          <p className="text-center text-muted-foreground mb-12">Find companions in your area</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {cities.map((city) => (
              <Link key={city} href="/">
                <Card className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-all">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-medium">{city}</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of verified users today</p>
          <Button size="lg" variant="outline" className="text-lg px-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90" onClick={() => window.location.href = '/api/login'} data-testid="button-join-now">
            Join Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center text-muted-foreground">
          <p>&copy; 2025 Elite Companions. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
