import { Button } from "@/components/ui/button";
import { TrendingUp, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface FilterChipsProps {
  onlineOnly: boolean;
  onOnlineChange: (value: boolean) => void;
  trendingOnly: boolean;
  onTrendingChange: (value: boolean) => void;
}

export default function FilterChips({
  onlineOnly,
  onOnlineChange,
  trendingOnly,
  onTrendingChange,
}: FilterChipsProps) {
  const handleTrendingClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onTrendingChange(!trendingOnly);
  };

  const handleOnlineClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onOnlineChange(!onlineOnly);
  };

  return (
    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
      {/* Trending Filter */}
      <Button
        variant={trendingOnly ? "default" : "outline"}
        size="sm"
        onClick={handleTrendingClick}
        onTouchEnd={handleTrendingClick}
        className="rounded-full h-7 px-2.5 text-xs touch-manipulation select-none"
        data-testid="chip-trending"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <TrendingUp className="w-3 h-3 mr-1" />
        Trending
      </Button>

      {/* Online Filter */}
      <Button
        variant={onlineOnly ? "default" : "outline"}
        size="sm"
        onClick={handleOnlineClick}
        onTouchEnd={handleOnlineClick}
        className="rounded-full h-7 px-2.5 text-xs touch-manipulation select-none"
        data-testid="chip-online"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        <Circle className={`w-2.5 h-2.5 mr-1 ${onlineOnly ? 'fill-current' : ''}`} />
        Online
      </Button>

      {/* Active Filters Count */}
      {(onlineOnly || trendingOnly) && (
        <Badge variant="secondary" className="rounded-full h-7 px-2.5 flex items-center text-xs">
          {[onlineOnly, trendingOnly].filter(Boolean).length} active
        </Badge>
      )}
    </div>
  );
}
