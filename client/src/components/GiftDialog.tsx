import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GIFT_TYPES, formatCurrency } from "@shared/membership";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Gift, Loader2, Flower2, Wine, Diamond, Ship } from "lucide-react";

const iconMap: Record<string, any> = {
  Flower2,
  Wine,
  Diamond,
  Ship
};

interface GiftDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  creatorId: number;
  creatorName: string;
}

export default function GiftDialog({ open, onOpenChange, creatorId, creatorName }: GiftDialogProps) {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const sendGiftMutation = useMutation({
    mutationFn: async (data: { toUserId: number; giftType: string; message?: string }) => {
      return await apiRequest("POST", "/api/gifts", data);
    },
    onSuccess: () => {
      toast({
        title: "Gift sent!",
        description: `Your gift has been sent to ${creatorName}`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      onOpenChange(false);
      setSelectedGift(null);
      setMessage("");
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send gift",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  const handleSendGift = () => {
    if (!selectedGift) return;

    sendGiftMutation.mutate({
      toUserId: creatorId,
      giftType: selectedGift,
      message: message.trim() || undefined,
    });
  };

  const selectedGiftData = GIFT_TYPES.find(g => g.id === selectedGift);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-send-gift">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5" />
            Send a Gift to {creatorName}
          </DialogTitle>
          <DialogDescription>
            Show your appreciation with a virtual gift
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Gift Options */}
          <div className="grid grid-cols-2 gap-3">
            {GIFT_TYPES.map((gift) => {
              const IconComponent = iconMap[gift.icon];
              return (
                <button
                  key={gift.id}
                  onClick={() => setSelectedGift(gift.id)}
                  className={`p-4 rounded-lg border-2 transition-all hover-elevate active-elevate-2 ${
                    selectedGift === gift.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border'
                  }`}
                  data-testid={`button-gift-${gift.id}`}
                >
                  <div className="flex justify-center mb-2">
                    {IconComponent && <IconComponent className="w-10 h-10 text-primary" />}
                  </div>
                  <div className="text-sm font-medium mb-1">{gift.name}</div>
                  <div className="text-lg font-bold text-primary">
                    {formatCurrency(gift.amount)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Optional Message */}
          <div className="space-y-2">
            <Label htmlFor="gift-message">Add a message (optional)</Label>
            <Textarea
              id="gift-message"
              placeholder="Write a personal message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={200}
              className="resize-none h-20"
              data-testid="input-gift-message"
            />
            <p className="text-xs text-muted-foreground text-right">
              {message.length}/200
            </p>
          </div>

          {/* Send Button */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={sendGiftMutation.isPending}
              data-testid="button-cancel-gift"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSendGift}
              disabled={!selectedGift || sendGiftMutation.isPending}
              className="flex-1"
              data-testid="button-send-gift"
            >
              {sendGiftMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send {selectedGiftData && formatCurrency(selectedGiftData.amount)}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
