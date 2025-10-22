import { ChevronLeft, Wallet as WalletIcon, CreditCard, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import YachtingHeader from "@/components/YachtingHeader";

export default function Wallet() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-2xl">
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
          <WalletIcon className="w-6 h-6" />
          Wallet & Payment
        </h1>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <DollarSign className="w-4 h-4" />
              Coming Soon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Wallet and payment features are currently under development. Soon you'll be able to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Add payment methods</li>
              <li>View transaction history</li>
              <li>Manage earnings (for creators)</li>
              <li>Purchase subscriptions</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
