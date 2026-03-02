import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { Slider } from '../components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { IndianRupee, Star, Filter, X } from 'lucide-react';
import { vehicles } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function VehicleListing() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';

  const [filters, setFilters] = useState({
    category: categoryParam,
    fuelType: [] as string[],
    transmission: [] as string[],
    hasAC: false,
    priceRange: [0, 5000] as [number, number],
    seats: [] as number[],
  });
  const [sortBy, setSortBy] = useState('popular');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'CNG', 'Manual'];
  const transmissionTypes = ['Manual', 'Automatic'];
  const seatOptions = [1, 2, 3, 5, 7, 12, 17];

  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter((vehicle) => {
      // Category filter
      if (filters.category && filters.category !== 'all-categories' && vehicle.category !== filters.category) {
        return false;
      }

      // Fuel type filter
      if (
        filters.fuelType.length > 0 &&
        !filters.fuelType.includes(vehicle.fuelType)
      ) {
        return false;
      }

      // Transmission filter
      if (
        filters.transmission.length > 0 &&
        !filters.transmission.includes(vehicle.transmission)
      ) {
        return false;
      }

      // AC filter
      if (filters.hasAC && !vehicle.hasAC) {
        return false;
      }

      // Price range filter
      if (
        vehicle.price < filters.priceRange[0] ||
        vehicle.price > filters.priceRange[1]
      ) {
        return false;
      }

      // Seats filter
      if (filters.seats.length > 0 && !filters.seats.includes(vehicle.seats)) {
        return false;
      }

      return true;
    });

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // popular - sort by reviews
        result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [filters, sortBy]);

  const toggleFilter = (type: 'fuelType' | 'transmission' | 'seats', value: any) => {
    setFilters((prev) => {
      const current = prev[type] as any[];
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [type]: updated };
    });
  };

  const clearFilters = () => {
    setFilters({
      category: 'all-categories',
      fuelType: [],
      transmission: [],
      hasAC: false,
      priceRange: [0, 5000],
      seats: [],
    });
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Clear All
        </Button>
      </div>

      {/* Category Filter */}
      <div>
        <Label className="mb-3 block">Category</Label>
        <Select
          value={filters.category}
          onValueChange={(value) => setFilters({ ...filters, category: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-categories">All Categories</SelectItem>
            <SelectItem value="Bicycle">Bicycle</SelectItem>
            <SelectItem value="Electric Scooter">Electric Scooter</SelectItem>
            <SelectItem value="Bike">Bike</SelectItem>
            <SelectItem value="Car">Car</SelectItem>
            <SelectItem value="SUV">SUV</SelectItem>
            <SelectItem value="Tempo Traveller">Tempo Traveller</SelectItem>
            <SelectItem value="Commercial Vehicle">Commercial Vehicle</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <Label className="mb-3 block">
          Price Range: ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}/day
        </Label>
        <Slider
          min={0}
          max={5000}
          step={100}
          value={filters.priceRange}
          onValueChange={(value) =>
            setFilters({ ...filters, priceRange: value as [number, number] })
          }
          className="mt-2"
        />
      </div>

      {/* Fuel Type */}
      <div>
        <Label className="mb-3 block">Fuel Type</Label>
        <div className="space-y-2">
          {fuelTypes.map((fuel) => (
            <div key={fuel} className="flex items-center space-x-2">
              <Checkbox
                id={`fuel-${fuel}`}
                checked={filters.fuelType.includes(fuel)}
                onCheckedChange={() => toggleFilter('fuelType', fuel)}
              />
              <label
                htmlFor={`fuel-${fuel}`}
                className="text-sm cursor-pointer"
              >
                {fuel}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <Label className="mb-3 block">Transmission</Label>
        <div className="space-y-2">
          {transmissionTypes.map((trans) => (
            <div key={trans} className="flex items-center space-x-2">
              <Checkbox
                id={`trans-${trans}`}
                checked={filters.transmission.includes(trans)}
                onCheckedChange={() => toggleFilter('transmission', trans)}
              />
              <label
                htmlFor={`trans-${trans}`}
                className="text-sm cursor-pointer"
              >
                {trans}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Seating Capacity */}
      <div>
        <Label className="mb-3 block">Seating Capacity</Label>
        <div className="space-y-2">
          {seatOptions.map((seat) => (
            <div key={seat} className="flex items-center space-x-2">
              <Checkbox
                id={`seat-${seat}`}
                checked={filters.seats.includes(seat)}
                onCheckedChange={() => toggleFilter('seats', seat)}
              />
              <label
                htmlFor={`seat-${seat}`}
                className="text-sm cursor-pointer"
              >
                {seat} {seat === 1 ? 'Seat' : 'Seats'}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* AC Filter */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="ac"
          checked={filters.hasAC}
          onCheckedChange={(checked) =>
            setFilters({ ...filters, hasAC: checked as boolean })
          }
        />
        <label htmlFor="ac" className="text-sm cursor-pointer">
          AC Only
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Available Vehicles</h1>
          <p className="text-muted-foreground">
            Found {filteredVehicles.length} vehicles
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <FilterPanel />
              </CardContent>
            </Card>
          </aside>

          {/* Mobile Filters Button */}
          <div className="lg:hidden mb-4">
            <Button
              onClick={() => setShowMobileFilters(true)}
              className="w-full"
              variant="outline"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters & Sort
            </Button>
          </div>

          {/* Mobile Filters Drawer */}
          {showMobileFilters && (
            <div className="fixed inset-0 bg-black/50 z-50 lg:hidden">
              <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-xl overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">Filters</h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowMobileFilters(false)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                  <FilterPanel />
                  <Button
                    className="w-full mt-6"
                    onClick={() => setShowMobileFilters(false)}
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredVehicles.length} results
              </p>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Vehicle Grid */}
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVehicles.map((vehicle) => (
                  <Link key={vehicle.id} to={`/vehicle/${vehicle.id}`}>
                    <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
                      <div className="relative">
                        <ImageWithFallback
                          src={`https://source.unsplash.com/400x250/?${vehicle.image}`}
                          alt={vehicle.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-3 right-3 bg-secondary text-white px-2 py-1 rounded text-sm font-semibold">
                          ₹{vehicle.price}/day
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{vehicle.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {vehicle.category}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span>{vehicle.fuelType}</span>
                          <span>•</span>
                          <span>{vehicle.transmission}</span>
                          <span>•</span>
                          <span>{vehicle.seats} Seats</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="font-semibold mr-1">{vehicle.rating}</span>
                            <span className="text-sm text-muted-foreground">
                              ({vehicle.reviews})
                            </span>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Rent Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground mb-4">
                  No vehicles found matching your filters.
                </p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
