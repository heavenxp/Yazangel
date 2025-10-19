import { Button } from "@/components/ui/button";
import { TrendingUp, ShieldCheck, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface FilterChipsProps {
  verifiedOnly: boolean;
  onVerifiedChange: (value: boolean) => void;
  onlineOnly: boolean;
  onOnlineChange: (value: boolean) => void;
  trendingOnly: boolean;
  onTrendingChange: (value: boolean) => void;
}

export default function FilterChips({
  verifiedOnly,
  onVerifiedChange,
  onlineOnly,
  onOnlineChange,
  trendingOnly,
  onTrendingChange,
}: FilterChipsProps) {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const touchMoveThreshold = 5; // Small threshold for filter chips

  const createTouchHandlers = (onChange: (value: boolean) => void, currentValue: boolean) => ({
    onTouchStart: (e: React.TouchEvent) => {
      const touch = e.touches[0];
      setTouchStart({ x: touch.clientX, y: touch.clientY });
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!touchStart) return;

      const touch = e.changedTouches[0];
      const deltaX = Math.abs(touch.clientX - touchStart.x);
      const deltaY = Math.abs(touch.clientY - touchStart.y);

      if (deltaX < touchMoveThreshold && deltaY < touchMoveThreshold) {
        e.preventDefault();
        e.stopPropagation();
        onChange(!currentValue);
      }

      setTouchStart(null);
    },
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onChange(!currentValue);
    },
  });

  const trendingHandlers = createTouchHandlers(onTrendingChange, trendingOnly);
  const verifiedHandlers = createTouchHandlers(onVerifiedChange, verifiedOnly);
  const onlineHandlers = createTouchHandlers(onOnlineChange, onlineOnly);

  return (
    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
      {/* Trending Filter */}
      <Button
        variant={trendingOnly ? "default" : "outline"}
        size="sm"
        {...trendingHandlers}
        className="rounded-full h-7 px-2.5 text-xs touch-manipulation select-none"
        data-testid="chip-trending"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <TrendingUp className="w-3 h-3 mr-1" />
        Trending
      </Button>

      {/* Verified Filter */}
      <Button
        variant={verifiedOnly ? "default" : "outline"}
        size="sm"
        {...verifiedHandlers}
        className="rounded-full h-7 px-2.5 text-xs touch-manipulation select-none"
        data-testid="chip-verified"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <ShieldCheck className="w-3 h-3 mr-1" />
        Verified
      </Button>

      {/* Online Filter */}
      <Button
        variant={onlineOnly ? "default" : "outline"}
        size="sm"
        {...onlineHandlers}
        className="rounded-full h-7 px-2.5 text-xs touch-manipulation select-none"
        data-testid="chip-online"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <Circle className={`w-2.5 h-2.5 mr-1 ${onlineOnly ? 'fill-current' : ''}`} />
        Online
      </Button>

      {/* Active Filters Count */}
      {(verifiedOnly || onlineOnly || trendingOnly) && (
        <Badge variant="secondary" className="rounded-full h-7 px-2.5 flex items-center text-xs">
          {[verifiedOnly, onlineOnly, trendingOnly].filter(Boolean).length} active
        </Badge>
      )}
    </div>
  );
}
