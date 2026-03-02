import { useParams, Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  IndianRupee,
  Star,
  Users,
  Fuel,
  Settings,
  Wind,
  Shield,
  CheckCircle,
  Calendar,
  ArrowLeft,
} from 'lucide-react';
import { vehicles } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === id);

  const [bookingDates, setBookingDates] = useState({
    pickupDate: '',
    returnDate: '',
  });

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Vehicle Not Found</h2>
          <Link to="/vehicles">
            <Button>Back to Vehicles</Button>
          </Link>
        </div>
      </div>
    );
  }

  const calculateDays = () => {
    if (!bookingDates.pickupDate || !bookingDates.returnDate) return 0;
    const pickup = new Date(bookingDates.pickupDate);
    const returnDate = new Date(bookingDates.returnDate);
    const diffTime = Math.abs(returnDate.getTime() - pickup.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const days = calculateDays();
  const basePrice = vehicle.price * days;
  const weeklyDiscount = days >= 7 ? basePrice * 0.1 : 0;
  const monthlyDiscount = days >= 30 ? basePrice * 0.2 : 0;
  const totalDiscount = monthlyDiscount || weeklyDiscount;
  const totalPrice = basePrice - totalDiscount;

  const handleBookNow = () => {
    if (!bookingDates.pickupDate || !bookingDates.returnDate) {
      alert('Please select pickup and return dates');
      return;
    }
    navigate('/booking', {
      state: {
        vehicle,
        pickupDate: bookingDates.pickupDate,
        returnDate: bookingDates.returnDate,
        days,
        totalPrice,
      },
    });
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/vehicles">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Vehicles
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <ImageWithFallback
                  src={`https://source.unsplash.com/800x500/?${vehicle.image}`}
                  alt={vehicle.name}
                  className="w-full h-96 object-cover rounded-t-lg"
                />
                <div className="grid grid-cols-4 gap-2 p-4">
                  {[1, 2, 3, 4].map((i) => (
                    <ImageWithFallback
                      key={i}
                      src={`https://source.unsplash.com/200x150/?${vehicle.image},${i}`}
                      alt={`${vehicle.name} ${i}`}
                      className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Vehicle Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{vehicle.name}</CardTitle>
                    <Badge variant="secondary">{vehicle.category}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-yellow-500 mb-1">
                      <Star className="w-5 h-5 fill-current mr-1" />
                      <span className="font-semibold">{vehicle.rating}</span>
                      <span className="text-sm text-muted-foreground ml-1">
                        ({vehicle.reviews} reviews)
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-primary flex items-center justify-end">
                      <IndianRupee className="w-6 h-6" />
                      {vehicle.price}
                      <span className="text-sm font-normal text-muted-foreground ml-1">
                        /day
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6">{vehicle.description}</p>

                {/* Specifications */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Seats</p>
                      <p className="font-semibold">{vehicle.seats}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Fuel className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Fuel</p>
                      <p className="font-semibold">{vehicle.fuelType}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Transmission</p>
                      <p className="font-semibold">{vehicle.transmission}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Wind className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">AC</p>
                      <p className="font-semibold">{vehicle.hasAC ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="font-semibold mb-3">Features Included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {vehicle.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Deposit & Documents */}
            <Card>
              <CardHeader>
                <CardTitle>Important Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Security Deposit</h4>
                    <p className="text-sm text-muted-foreground">
                      Refundable security deposit of ₹{vehicle.deposit.toLocaleString('en-IN')} required at the time of pickup.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">Required Documents</h4>
                    <ul className="text-sm text-muted-foreground list-disc list-inside">
                      <li>Valid Aadhar Card</li>
                      <li>Valid Driving License (for motorized vehicles)</li>
                      <li>Address Proof</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Book This Vehicle</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="pickup">Pickup Date</Label>
                  <Input
                    id="pickup"
                    type="date"
                    value={bookingDates.pickupDate}
                    onChange={(e) =>
                      setBookingDates({ ...bookingDates, pickupDate: e.target.value })
                    }
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div>
                  <Label htmlFor="return">Return Date</Label>
                  <Input
                    id="return"
                    type="date"
                    value={bookingDates.returnDate}
                    onChange={(e) =>
                      setBookingDates({ ...bookingDates, returnDate: e.target.value })
                    }
                    min={bookingDates.pickupDate || new Date().toISOString().split('T')[0]}
                  />
                </div>

                {days > 0 && (
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {days} {days === 1 ? 'day' : 'days'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Base Price</span>
                      <span>₹{basePrice.toLocaleString('en-IN')}</span>
                    </div>
                    {totalDiscount > 0 && (
                      <>
                        <div className="flex items-center justify-between text-sm text-green-600">
                          <span>
                            {days >= 30 ? 'Monthly' : 'Weekly'} Discount (
                            {days >= 30 ? '20%' : '10%'})
                          </span>
                          <span>-₹{totalDiscount.toLocaleString('en-IN')}</span>
                        </div>
                      </>
                    )}
                    <div className="border-t border-border pt-2 flex items-center justify-between font-semibold">
                      <span>Total Amount</span>
                      <span className="text-primary">
                        ₹{totalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}

                <Button
                  className="w-full bg-secondary hover:bg-secondary/90"
                  size="lg"
                  onClick={handleBookNow}
                >
                  Book Now
                </Button>

                <div className="text-xs text-center text-muted-foreground">
                  Free cancellation up to 24 hours before pickup
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <h4 className="font-semibold text-sm">Need Help?</h4>
                  <a
                    href="tel:+911800123456"
                    className="flex items-center text-sm text-primary hover:underline"
                  >
                    Call: 1800-123-456
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-primary hover:underline"
                  >
                    WhatsApp Support
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
