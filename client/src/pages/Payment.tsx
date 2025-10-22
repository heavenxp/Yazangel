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

        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Gift className="w-6 h-6" />
          Add Balance
        </h1>
        <p className="text-muted-foreground mb-6">
          Purchase gift credits and manage your payment methods
        </p>

        {/* Gift Packages */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Buy Gift Credits
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {GIFT_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative border rounded-lg p-3 ${
                  pkg.popular ? 'border-primary bg-primary/5' : 'border-border'
                }`}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-primary text-xs px-2" data-testid={`badge-popular-${pkg.id}`}>
                    Popular
                  </Badge>
                )}
                <div className="text-center mb-3 mt-2">
                  <h3 className="text-xl font-bold" data-testid={`text-credits-${pkg.id}`}>
                    {formatCurrency(pkg.credits)}
                  </h3>
                  <p className="text-xs text-muted-foreground">Credits</p>
                </div>
                {pkg.discount > 0 && (
                  <div className="mb-2 text-center">
                    <Badge variant="secondary" className="text-xs" data-testid={`badge-discount-${pkg.id}`}>
                      +{pkg.discount}%
                    </Badge>
                  </div>
                )}
                <div className="text-center mb-3">
                  <p className="text-lg font-bold" data-testid={`text-price-${pkg.id}`}>
                    {formatCurrency(pkg.price)}
                  </p>
                </div>
                <Button 
                  className="w-full" 
                  size="sm"
                  variant={pkg.popular ? 'default' : 'outline'}
                  data-testid={`button-buy-${pkg.id}`}
                >
                  Buy
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Payment Methods
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-3">No payment methods</p>
                <Button size="sm" variant="outline" data-testid="button-add-payment">
                  Add Method
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Subscriptions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Subscriptions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground">No active subscriptions</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
