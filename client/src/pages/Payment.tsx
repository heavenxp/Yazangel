import { useAuth } from "@/hooks/useAuth";
import { ChevronLeft, CreditCard, Lock, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import YachtingHeader from "@/components/YachtingHeader";
import { useState } from "react";

export default function Payment() {
  const { user, isAuthenticated } = useAuth();
  const [giftAmount, setGiftAmount] = useState<string>('');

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

  // Calculate price based on gift amount (10% markup)
  const calculatePrice = (giftValue: number) => {
    return Math.round(giftValue * 1.1); // 10% markup
  };

  const giftValue = parseFloat(giftAmount) || 0;
  const priceInCents = calculatePrice(giftValue * 100);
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
          <CreditCard className="w-6 h-6" />
          Payments
        </h1>
        <p className="text-muted-foreground mb-6">
          Purchase gift credits and manage payment methods
        </p>

        {/* Gift Purchase */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Gift className="w-4 h-4" />
              Buy Gift Credits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="gift-amount" data-testid="label-gift-amount">
                  Enter Gift Amount
                </Label>
                <div className="flex gap-3 mt-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      $
                    </span>
                    <Input
                      id="gift-amount"
                      type="number"
                      min="1"
                      step="1"
                      placeholder="0.00"
                      value={giftAmount}
                      onChange={(e) => setGiftAmount(e.target.value)}
                      className="pl-7"
                      data-testid="input-gift-amount"
                    />
                  </div>
                </div>
              </div>

              {giftValue > 0 && (
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Gift Credits</span>
                    <span className="font-semibold" data-testid="text-gift-credits">
                      {formatCurrency(giftValue * 100)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm font-medium">Total Price</span>
                    <span className="text-xl font-bold text-primary" data-testid="text-total-price">
                      {formatCurrency(priceInCents)}
                    </span>
                  </div>
                </div>
              )}

              <Button 
                className="w-full"
                disabled={giftValue <= 0}
                data-testid="button-purchase"
              >
                Purchase Credits
              </Button>
            </div>
          </CardContent>
        </Card>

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
