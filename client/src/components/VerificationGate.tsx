import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Lock } from "lucide-react";
import { Link } from "wouter";

export default function VerificationGate() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <Card className="max-w-lg w-full">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="font-serif text-3xl mb-2">Exclusive Access Required</CardTitle>
          <CardDescription className="text-base">
            This content is only available to verified users. Complete the verification process to unlock exclusive profiles and features.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <h4 className="font-semibold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-verified" />
              Verification Benefits
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Access exclusive premium profiles</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Post reviews and ratings</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>View enhanced profile details</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Join the verified community</span>
              </li>
            </ul>
          </div>

          <Link href="/verify">
            <Button className="w-full" size="lg" data-testid="button-get-verified">
              <ShieldCheck className="w-5 h-5 mr-2" />
              Get Verified Now
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
