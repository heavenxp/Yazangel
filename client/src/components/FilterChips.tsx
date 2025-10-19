import { Button } from "@/components/ui/button";
import { TrendingUp, ShieldCheck, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
  return (
    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
      {/* Trending Filter */}
      <Button
        variant={trendingOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onTrendingChange(!trendingOnly)}
        className="rounded-full h-7 px-2.5 text-xs"
        data-testid="chip-trending"
      >
        <TrendingUp className="w-3 h-3 mr-1" />
        Trending
      </Button>

      {/* Verified Filter */}
      <Button
        variant={verifiedOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onVerifiedChange(!verifiedOnly)}
        className="rounded-full h-7 px-2.5 text-xs"
        data-testid="chip-verified"
      >
        <ShieldCheck className="w-3 h-3 mr-1" />
        Verified
      </Button>

      {/* Online Filter */}
      <Button
        variant={onlineOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onOnlineChange(!onlineOnly)}
        className="rounded-full h-7 px-2.5 text-xs"
        data-testid="chip-online"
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
