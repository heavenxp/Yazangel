import { Button } from "@/components/ui/button";
import { MapPin, ShieldCheck, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface FilterChipsProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  verifiedOnly: boolean;
  onVerifiedChange: (value: boolean) => void;
  onlineOnly: boolean;
  onOnlineChange: (value: boolean) => void;
  cities: string[];
}

export default function FilterChips({
  selectedCity,
  onCityChange,
  verifiedOnly,
  onVerifiedChange,
  onlineOnly,
  onOnlineChange,
  cities,
}: FilterChipsProps) {
  return (
    <div className="sticky top-14 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4 py-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {/* City Filter */}
          <div className="flex gap-2 items-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <select
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="h-8 px-3 py-1 text-sm rounded-full border bg-background hover:bg-muted transition-colors cursor-pointer"
              data-testid="select-city-chip"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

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
          {(selectedCity || verifiedOnly || onlineOnly) && (
            <Badge variant="secondary" className="rounded-full h-8 px-3 flex items-center">
              {[selectedCity, verifiedOnly, onlineOnly].filter(Boolean).length} active
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
