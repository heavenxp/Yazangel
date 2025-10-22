import { useAuth } from "@/hooks/useAuth";
import { ChevronLeft, CreditCard, Lock, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import YachtingHeader from "@/components/YachtingHeader";

const GIFT_PACKAGES = [
  {
    id: 'starter',
    credits: 1000, // $10 worth
    price: 1200, // $12 cost
    discount: 0,
    popular: false
  },
  {
    id: 'popular',
    credits: 5000, // $50 worth
    price: 5500, // $55 cost
    discount: 10,
    popular: true
  },
  {
    id: 'value',
    credits: 10000, // $100 worth
    price: 10500, // $105 cost
    discount: 20,
    popular: false
  },
  {
    id: 'premium',
    credits: 25000, // $250 worth
    price: 25000, // $250 cost
    discount: 25,
    popular: false
  }
];

export default function Payment() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return (
      <>
        <YachtingHeader />
        <div className="min-h-screen bg-background pb-20 md:pb-0">
          <div className="container mx-auto px-4 py-6 max-w-2xl">
            <p className="text-center text-muted-foreground">Please log in to manage payment</p>
          </div>
        </div>
      </>
    );
  }

  const formatCurrency = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-4xl">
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
          <Gift className="w-6 h-6" />
          Add Balance
        </h1>

        {/* Gift Packages */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Buy Gift Credits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Purchase gift credits to send to creators. Larger packages include bonus credits!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GIFT_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`relative border rounded-lg p-4 ${
                    pkg.popular ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                >
                  {pkg.popular && (
                    <Badge className="absolute -top-2 right-4 bg-primary" data-testid={`badge-popular-${pkg.id}`}>
                      Most Popular
                    </Badge>
                  )}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold" data-testid={`text-credits-${pkg.id}`}>
                      {formatCurrency(pkg.credits)}
                    </h3>
                    <p className="text-sm text-muted-foreground">Gift Credits</p>
                  </div>
                  {pkg.discount > 0 && (
                    <div className="mb-3">
                      <Badge variant="secondary" data-testid={`badge-discount-${pkg.id}`}>
                        {pkg.discount}% Bonus Credits
                      </Badge>
                    </div>
                  )}
                  <div className="mb-4">
                    <p className="text-xl font-bold" data-testid={`text-price-${pkg.id}`}>
                      {formatCurrency(pkg.price)}
                    </p>
                  </div>
                  <Button 
                    className="w-full" 
                    variant={pkg.popular ? 'default' : 'outline'}
                    data-testid={`button-buy-${pkg.id}`}
                  >
                    Purchase
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Payment Methods
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Manage your payment methods and billing information
            </p>
            <div className="border rounded-lg p-4 text-center">
              <p className="text-muted-foreground mb-4">No payment methods added yet</p>
              <Button data-testid="button-add-payment">
                Add Payment Method
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Subscriptions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Active Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              View and manage your active subscriptions
            </p>
            <div className="border rounded-lg p-4 text-center">
              <p className="text-muted-foreground">No active subscriptions</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
