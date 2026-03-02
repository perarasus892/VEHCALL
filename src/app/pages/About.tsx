import { Card, CardContent } from '../components/ui/card';
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  TrendingUp,
  MapPin,
  CheckCircle,
} from 'lucide-react';

export function About() {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '50,000+' },
    { icon: MapPin, label: 'Cities Covered', value: '25+' },
    { icon: Award, label: 'Years of Service', value: '5+' },
    { icon: TrendingUp, label: 'Vehicles Available', value: '10,000+' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Affordability',
      description:
        'We believe in making vehicle rentals accessible to everyone with transparent, budget-friendly pricing.',
    },
    {
      icon: CheckCircle,
      title: 'Reliability',
      description:
        'All our vehicles are regularly serviced and verified to ensure a safe and smooth experience.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description:
        '24/7 support and easy booking process designed keeping our customers at the center.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About RentIndia</h1>
          <p className="text-xl text-white/90">
            Making Vehicle Rentals Affordable for Everyone in India
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Target className="w-8 h-8 text-secondary" />
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                At RentIndia, our mission is to democratize vehicle rentals across India. We
                understand that not everyone can afford to own a vehicle, but everyone deserves
                access to affordable and reliable transportation when they need it.
              </p>
              <p className="text-muted-foreground mb-4">
                Whether you're a student needing a bicycle for campus commute, a professional
                looking for a scooter for city travel, a family planning a road trip, or a small
                business owner needing commercial vehicles - we've got you covered.
              </p>
              <p className="text-muted-foreground">
                We're committed to providing transparent pricing with no hidden charges, making
                vehicle rentals accessible to students, families, travelers, and small businesses
                across India.
              </p>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="w-8 h-8 text-secondary" />
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                We envision a future where renting a vehicle is as easy as ordering food online.
                A future where every Indian, regardless of their economic background, has access
                to affordable and reliable transportation options.
              </p>
              <p className="text-muted-foreground mb-4">
                We aim to be present in every major city and town in India, offering the widest
                range of vehicles - from bicycles to commercial trucks - all at prices that don't
                burn a hole in your pocket.
              </p>
              <p className="text-muted-foreground">
                Through technology and customer-centric approach, we're building India's most
                trusted and affordable vehicle rental platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Journey So Far</h2>
            <p className="text-muted-foreground">
              Trusted by thousands across India
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Core Values</h2>
            <p className="text-muted-foreground">
              What drives us every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-8 text-center">
                    <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Who We Serve</h2>
            <p className="text-muted-foreground">
              Affordable rentals for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Students',
                description: 'Affordable bicycles and scooters for campus commute',
                emoji: '🎓',
              },
              {
                title: 'Families',
                description: 'Comfortable cars and SUVs for weekend getaways',
                emoji: '👨‍👩‍👧‍👦',
              },
              {
                title: 'Travelers',
                description: 'Bikes and cars for exploring new cities',
                emoji: '🧳',
              },
              {
                title: 'Small Businesses',
                description: 'Commercial vehicles for goods transport',
                emoji: '🏪',
              },
            ].map((audience, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4">{audience.emoji}</div>
                  <h3 className="font-semibold mb-2">{audience.title}</h3>
                  <p className="text-sm text-muted-foreground">{audience.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
          <p className="text-lg mb-8 text-white/90">
            Be part of India's most affordable vehicle rental community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/vehicles"
              className="inline-flex items-center justify-center px-6 py-3 bg-secondary hover:bg-secondary/90 text-white rounded-md font-medium transition-colors"
            >
              Start Renting
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white rounded-md font-medium transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
