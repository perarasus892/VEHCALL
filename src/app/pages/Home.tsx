import { Link } from 'react-router';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Bike,
  Zap,
  Car,
  CarFront,
  Bus,
  Truck,
  IndianRupee,
  ShieldCheck,
  Headphones,
  Smartphone,
  BadgeCheck,
  Users,
  Star,
  Search,
} from 'lucide-react';
import { cities, categories, whyChooseUs, testimonials } from '../data/mockData';

const iconMap: Record<string, any> = {
  Bike,
  Zap,
  BikeIcon: Bike,
  Car,
  CarFront,
  Bus,
  Truck,
  IndianRupee,
  ShieldCheck,
  Headphones,
  Smartphone,
  BadgeCheck,
  Users,
};

export function Home() {
  const [searchParams, setSearchParams] = useState({
    city: '',
    pickupDate: '',
    returnDate: '',
    category: '',
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchParams.category && searchParams.category !== 'all-categories') {
      params.append('category', searchParams.category);
    }
    window.location.href = `/vehicles${params.toString() ? '?' + params.toString() : ''}`;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-primary via-primary to-blue-900 text-white py-16 md:py-24"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.85), rgba(30, 58, 138, 0.85)), url('https://images.unsplash.com/photo-1762805020063-b5de932fd395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaXR5JTIwdHJhZmZpYyUyMGNhcnMlMjBiaWtlc3xlbnwxfHx8fDE3NzE4NTY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Affordable Vehicle Rentals Across India
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              From bicycles to commercial vehicles - rent what you need, when you need it.
              Low prices, no hidden charges.
            </p>
          </div>

          {/* Search Box */}
          <Card className="max-w-4xl mx-auto shadow-2xl">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="lg:col-span-1">
                  <Label htmlFor="city">City</Label>
                  <Select
                    value={searchParams.city}
                    onValueChange={(value) =>
                      setSearchParams({ ...searchParams, city: value })
                    }
                  >
                    <SelectTrigger id="city">
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city.name} value={city.name}>
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="lg:col-span-1">
                  <Label htmlFor="pickup">Pickup Date</Label>
                  <Input
                    id="pickup"
                    type="date"
                    value={searchParams.pickupDate}
                    onChange={(e) =>
                      setSearchParams({ ...searchParams, pickupDate: e.target.value })
                    }
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="lg:col-span-1">
                  <Label htmlFor="return">Return Date</Label>
                  <Input
                    id="return"
                    type="date"
                    value={searchParams.returnDate}
                    onChange={(e) =>
                      setSearchParams({ ...searchParams, returnDate: e.target.value })
                    }
                    min={searchParams.pickupDate || new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="lg:col-span-1">
                  <Label htmlFor="category">Vehicle Type</Label>
                  <Select
                    value={searchParams.category}
                    onValueChange={(value) =>
                      setSearchParams({ ...searchParams, category: value })
                    }
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="All vehicles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-categories">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.name} value={cat.name}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="lg:col-span-1 flex items-end">
                  <Button
                    className="w-full bg-secondary hover:bg-secondary/90"
                    onClick={handleSearch}
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Popular Cities */}
          <div className="mt-6 text-center">
            <p className="text-white/80 text-sm mb-2">Popular Cities:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {cities.slice(0, 6).map((city) => (
                <span
                  key={city.name}
                  className="px-3 py-1 bg-white/10 rounded-full text-sm hover:bg-white/20 cursor-pointer transition-colors"
                >
                  {city.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              Browse by Category
            </h2>
            <p className="text-muted-foreground">
              Choose from our wide range of vehicles for every need
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => {
              const Icon = iconMap[category.icon];
              return (
                <Link
                  key={category.name}
                  to={`/vehicles?category=${encodeURIComponent(category.name)}`}
                >
                  <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer h-full">
                    <CardContent className="p-6 text-center">
                      <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">{category.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {category.description}
                      </p>
                      <p className="text-secondary font-semibold flex items-center justify-center">
                        <IndianRupee className="w-4 h-4" />
                        {category.priceFrom}+/day
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link to="/vehicles">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                View All Vehicles
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              Why Choose RentIndia?
            </h2>
            <p className="text-muted-foreground">
              We're committed to making vehicle rentals easy and affordable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <div key={item.title} className="flex space-x-4">
                  <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              What Our Customers Say
            </h2>
            <p className="text-muted-foreground">
              Trusted by thousands of happy customers across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-3">
                      <span className="text-primary font-semibold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{testimonial.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Hit the Road?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Join thousands of satisfied customers. Book your vehicle today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/vehicles">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-white"
              >
                Browse Vehicles
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white hover:bg-white hover:text-primary"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
