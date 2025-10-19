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
    <div className="flex gap-2 overflow-x-auto scrollbar-hide">
      {/* Trending Filter */}
      <Button
        variant={trendingOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onTrendingChange(!trendingOnly)}
        className="rounded-full h-8"
        data-testid="chip-trending"
      >
        <TrendingUp className="w-4 h-4 mr-1" />
        Trending
      </Button>

      {/* Verified Filter */}
      <Button
        variant={verifiedOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onVerifiedChange(!verifiedOnly)}
        className="rounded-full h-8"
        data-testid="chip-verified"
      >
        <ShieldCheck className="w-4 h-4 mr-1" />
        Verified
      </Button>

      {/* Online Filter */}
      <Button
        variant={onlineOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onOnlineChange(!onlineOnly)}
        className="rounded-full h-8"
        data-testid="chip-online"
      >
        <Circle className={`w-3 h-3 mr-1 ${onlineOnly ? 'fill-current' : ''}`} />
        Online
      </Button>

      {/* Active Filters Count */}
      {(verifiedOnly || onlineOnly || trendingOnly) && (
        <Badge variant="secondary" className="rounded-full h-8 px-3 flex items-center">
          {[verifiedOnly, onlineOnly, trendingOnly].filter(Boolean).length} active
        </Badge>
      )}
    </div>
  );
}
