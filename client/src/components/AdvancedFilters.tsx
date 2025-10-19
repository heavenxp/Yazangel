import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SlidersHorizontal, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export interface FilterState {
  country: string | undefined;
  state: string | undefined;
  city: string | undefined;
  ageMin: string | undefined;
  ageMax: string | undefined;
  height: string | undefined;
  bodyType: string | undefined;
  ethnicity: string | undefined;
  hairColor: string | undefined;
  eyeColor: string | undefined;
  piercings: string | undefined;
  tattoos: string | undefined;
  smokes: string | undefined;
  drinks: string | undefined;
  education: string | undefined;
}

interface AdvancedFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearAll: () => void;
  countries: string[];
  states: string[];
  cities: string[];
}

export default function AdvancedFilters({
  filters,
  onFiltersChange,
  onClearAll,
  countries,
  states,
  cities,
}: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updateFilter = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    
    // Clear dependent filters when parent changes
    if (key === 'country') {
      newFilters.state = undefined;
      newFilters.city = undefined;
    } else if (key === 'state') {
      newFilters.city = undefined;
    }
    
    onFiltersChange(newFilters);
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const filterOptions = {
    bodyType: ["Slim", "Athletic", "Petite", "Average", "Curvy"],
    ethnicity: ["Caucasian", "African American", "Hispanic", "Asian", "Mixed"],
    hairColor: ["Blonde", "Brunette", "Brown", "Black", "Red"],
    eyeColor: ["Blue", "Brown", "Green", "Hazel"],
    piercings: ["None", "Ears", "Multiple", "Ears, Nose"],
    tattoos: ["None", "Small", "Yes"],
    smokes: ["No", "Yes", "Occasionally"],
    drinks: ["No", "Yes", "Socially", "Occasionally"],
    education: [
      "High School",
      "Some College",
      "Bachelor's Degree",
      "Master's Degree",
      "MBA",
      "PhD",
    ],
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          className="gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 border-0 touch-manipulation select-none"
          data-testid="button-advanced-filters"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-1 rounded-full px-2 bg-white/20">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Advanced Filters</SheetTitle>
          <SheetDescription>
            Refine your search with detailed filters
          </SheetDescription>
        </SheetHeader>

        {/* Action Buttons at Top */}
        <div className="flex gap-3 mt-6 pb-4 border-b">
          <Button
            className="flex-1 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 border-0"
            onClick={() => setIsOpen(false)}
            data-testid="button-apply-filters"
          >
            Apply Filters
          </Button>
          {activeFilterCount > 0 && (
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => {
                onClearAll();
              }}
              data-testid="button-clear-filters"
            >
              <X className="w-4 h-4" />
              Clear
            </Button>
          )}
        </div>

        <div className="mt-6 space-y-6">
          {/* Location Section */}
          <div className="space-y-4 pb-4 border-b">
            <h3 className="text-sm font-semibold">Location</h3>
            
            {/* Country */}
            <div className="space-y-2">
              <Label>Country</Label>
              <Select
                value={filters.country}
                onValueChange={(val) => updateFilter("country", val)}
              >
                <SelectTrigger data-testid="select-country">
                  <SelectValue placeholder="All Countries" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* State */}
            <div className="space-y-2">
              <Label>State</Label>
              <Select
                value={filters.state}
                onValueChange={(val) => updateFilter("state", val)}
              >
                <SelectTrigger data-testid="select-state">
                  <SelectValue placeholder="All States" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label>City</Label>
              <Select
                value={filters.city}
                onValueChange={(val) => updateFilter("city", val)}
              >
                <SelectTrigger data-testid="select-city">
                  <SelectValue placeholder="All Cities" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Age Range */}
          <div className="space-y-2">
            <Label>Age Range</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Select
                  value={filters.ageMin}
                  onValueChange={(val) => updateFilter("ageMin", val)}
                >
                  <SelectTrigger data-testid="select-age-min">
                    <SelectValue placeholder="Min" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 13 }, (_, i) => 18 + i).map((age) => (
                      <SelectItem key={age} value={age.toString()}>
                        {age}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select
                  value={filters.ageMax}
                  onValueChange={(val) => updateFilter("ageMax", val)}
                >
                  <SelectTrigger data-testid="select-age-max">
                    <SelectValue placeholder="Max" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 13 }, (_, i) => 18 + i).map((age) => (
                      <SelectItem key={age} value={age.toString()}>
                        {age}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Body Type */}
          <div className="space-y-2">
            <Label>Body Type</Label>
            <Select
              value={filters.bodyType}
              onValueChange={(val) => updateFilter("bodyType", val)}
            >
              <SelectTrigger data-testid="select-body-type">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.bodyType.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Ethnicity */}
          <div className="space-y-2">
            <Label>Ethnicity</Label>
            <Select
              value={filters.ethnicity}
              onValueChange={(val) => updateFilter("ethnicity", val)}
            >
              <SelectTrigger data-testid="select-ethnicity">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.ethnicity.map((eth) => (
                  <SelectItem key={eth} value={eth}>
                    {eth}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Hair Color */}
          <div className="space-y-2">
            <Label>Hair Color</Label>
            <Select
              value={filters.hairColor}
              onValueChange={(val) => updateFilter("hairColor", val)}
            >
              <SelectTrigger data-testid="select-hair-color">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.hairColor.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Eye Color */}
          <div className="space-y-2">
            <Label>Eye Color</Label>
            <Select
              value={filters.eyeColor}
              onValueChange={(val) => updateFilter("eyeColor", val)}
            >
              <SelectTrigger data-testid="select-eye-color">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.eyeColor.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Piercings */}
          <div className="space-y-2">
            <Label>Piercings</Label>
            <Select
              value={filters.piercings}
              onValueChange={(val) => updateFilter("piercings", val)}
            >
              <SelectTrigger data-testid="select-piercings">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.piercings.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tattoos */}
          <div className="space-y-2">
            <Label>Tattoos</Label>
            <Select
              value={filters.tattoos}
              onValueChange={(val) => updateFilter("tattoos", val)}
            >
              <SelectTrigger data-testid="select-tattoos">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.tattoos.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Smokes */}
          <div className="space-y-2">
            <Label>Smokes</Label>
            <Select
              value={filters.smokes}
              onValueChange={(val) => updateFilter("smokes", val)}
            >
              <SelectTrigger data-testid="select-smokes">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.smokes.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Drinks */}
          <div className="space-y-2">
            <Label>Drinks</Label>
            <Select
              value={filters.drinks}
              onValueChange={(val) => updateFilter("drinks", val)}
            >
              <SelectTrigger data-testid="select-drinks">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.drinks.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <Label>Education</Label>
            <Select
              value={filters.education}
              onValueChange={(val) => updateFilter("education", val)}
            >
              <SelectTrigger data-testid="select-education">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.education.map((edu) => (
                  <SelectItem key={edu} value={edu}>
                    {edu}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
