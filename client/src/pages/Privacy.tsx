import { ChevronLeft, FileText, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import YachtingHeader from "@/components/YachtingHeader";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <YachtingHeader />
      
      <div className="container mx-auto px-4 py-6 max-w-3xl">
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
          <FileText className="w-6 h-6" />
          Privacy & Terms
        </h1>

        <Tabs defaultValue="privacy" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
            <TabsTrigger value="terms">Terms of Service</TabsTrigger>
          </TabsList>
          
          <TabsContent value="privacy" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Shield className="w-4 h-4" />
                  Privacy Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground mb-4">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
                
                <h3 className="font-semibold mt-4 mb-2">Information We Collect</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  We collect information you provide directly to us, including your name, email address, 
                  profile information, and any content you post on the platform.
                </p>

                <h3 className="font-semibold mt-4 mb-2">How We Use Your Information</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  We use the information we collect to provide, maintain, and improve our services, 
                  communicate with you, and ensure platform safety.
                </p>

                <h3 className="font-semibold mt-4 mb-2">Data Security</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  We implement appropriate technical and organizational measures to protect your 
                  personal information against unauthorized access, alteration, or destruction.
                </p>

                <h3 className="font-semibold mt-4 mb-2">Contact Us</h3>
                <p className="text-sm text-muted-foreground">
                  If you have questions about this Privacy Policy, please contact our support team.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="terms" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="w-4 h-4" />
                  Terms of Service
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground mb-4">
                  Last updated: {new Date().toLocaleDateString()}
                </p>
                
                <h3 className="font-semibold mt-4 mb-2">Acceptance of Terms</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  By accessing and using this platform, you accept and agree to be bound by the 
                  terms and provisions of this agreement.
                </p>

                <h3 className="font-semibold mt-4 mb-2">User Responsibilities</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Users are responsible for maintaining the confidentiality of their account information 
                  and for all activities that occur under their account.
                </p>

                <h3 className="font-semibold mt-4 mb-2">Prohibited Activities</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Users must not engage in any activity that violates applicable laws, infringes on 
                  others' rights, or disrupts the platform's operation.
                </p>

                <h3 className="font-semibold mt-4 mb-2">Termination</h3>
                <p className="text-sm text-muted-foreground">
                  We reserve the right to terminate or suspend access to our service immediately, 
                  without prior notice, for any reason.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
