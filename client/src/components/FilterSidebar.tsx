import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface FilterSidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCity: string;
  onCityChange: (value: string) => void;
  selectedAvailability: string[];
  onAvailabilityChange: (value: string[]) => void;
  exclusiveOnly: boolean;
  onExclusiveOnlyChange: (value: boolean) => void;
  selectedCategories: string[];
  onCategoriesChange: (value: string[]) => void;
  onClearFilters: () => void;
  cities: string[];
  categories: string[];
}

function FilterContent({
  searchQuery,
  onSearchChange,
  selectedCity,
  onCityChange,
  selectedAvailability,
  onAvailabilityChange,
  exclusiveOnly,
  onExclusiveOnlyChange,
  selectedCategories,
  onCategoriesChange,
  onClearFilters,
  cities,
  categories,
}: FilterSidebarProps) {
  const availabilityOptions = [
    { value: 'available_now', label: 'Available Now' },
    { value: 'available_tonight', label: 'Available Tonight' },
  ];

  const toggleAvailability = (value: string) => {
    if (selectedAvailability.includes(value)) {
      onAvailabilityChange(selectedAvailability.filter(v => v !== value));
    } else {
      onAvailabilityChange([...selectedAvailability, value]);
    }
  };

  const toggleCategory = (value: string) => {
    if (selectedCategories.includes(value)) {
      onCategoriesChange(selectedCategories.filter(v => v !== value));
    } else {
      onCategoriesChange([...selectedCategories, value]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search" className="text-sm font-semibold">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
            data-testid="input-search"
          />
        </div>
      </div>

      <Separator />

      {/* Location */}
      <div className="space-y-2">
        <Label htmlFor="city" className="text-sm font-semibold">Location</Label>
        <select
          id="city"
          value={selectedCity}
          onChange={(e) => onCityChange(e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          data-testid="select-city"
        >
          <option value="">All Cities</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <Separator />

      {/* Availability */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Availability</Label>
        <div className="space-y-2">
          {availabilityOptions.map(option => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={`availability-${option.value}`}
                checked={selectedAvailability.includes(option.value)}
                onCheckedChange={() => toggleAvailability(option.value)}
                data-testid={`checkbox-availability-${option.value}`}
              />
              <label
                htmlFor={`availability-${option.value}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Categories */}
      {categories.length > 0 && (
        <>
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Categories</Label>
            <ScrollArea className="h-32">
              <div className="space-y-2">
                {categories.map(category => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={`category-${category}`}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={() => toggleCategory(category)}
                      data-testid={`checkbox-category-${category}`}
                    />
                    <label
                      htmlFor={`category-${category}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <Separator />
        </>
      )}

      {/* Exclusive Only */}
      <div className="flex items-center justify-between">
        <Label htmlFor="exclusive-only" className="text-sm font-semibold cursor-pointer">
          Exclusive Only
        </Label>
        <Switch
          id="exclusive-only"
          checked={exclusiveOnly}
          onCheckedChange={onExclusiveOnlyChange}
          data-testid="switch-exclusive-only"
        />
      </div>

      <Separator />

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={onClearFilters}
        data-testid="button-clear-filters"
      >
        <X className="w-4 h-4 mr-2" />
        Clear All Filters
      </Button>
    </div>
  );
}

export default function FilterSidebar(props: FilterSidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[280px] sticky top-20 h-[calc(100vh-5rem)] overflow-hidden">
        <div className="h-full p-6 bg-card rounded-lg border">
          <h2 className="font-serif text-2xl font-bold mb-6">Filters</h2>
          <ScrollArea className="h-[calc(100%-4rem)]">
            <FilterContent {...props} />
          </ScrollArea>
        </div>
      </aside>

      {/* Mobile Filter Sheet */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="default" className="fixed bottom-4 right-4 z-50 shadow-lg" data-testid="button-open-filters">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
              <SheetTitle className="font-serif text-2xl">Filters</SheetTitle>
            </SheetHeader>
            <ScrollArea className="h-[calc(100vh-8rem)] mt-6">
              <FilterContent {...props} />
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
