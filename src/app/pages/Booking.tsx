import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import {
  IndianRupee,
  User,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  CheckCircle,
  ArrowLeft,
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    aadharNumber: '',
    licenseNumber: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No Booking Data</h2>
          <Link to="/vehicles">
            <Button>Browse Vehicles</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { vehicle, pickupDate, returnDate, days, totalPrice } = bookingData;

  const handleSendOTP = () => {
    if (!formData.phone || formData.phone.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setOtpSent(true);
    // In real app, send OTP via SMS
    alert('OTP sent to your mobile number (Demo: use 123456)');
  };

  const handleVerifyOTP = () => {
    if (otp === '123456') {
      setStep(2);
    } else {
      alert('Invalid OTP. Try 123456 for demo');
    }
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    // In real app, integrate payment gateway
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to={`/vehicle/${vehicle.id}`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Vehicle
          </Button>
        </Link>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div
              className={`flex items-center ${
                step >= 1 ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= 1 ? 'bg-primary text-white' : 'bg-muted'
                }`}
              >
                1
              </div>
              <span className="ml-2 hidden sm:inline">Details</span>
            </div>
            <div className="w-12 h-0.5 bg-border" />
            <div
              className={`flex items-center ${
                step >= 2 ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= 2 ? 'bg-primary text-white' : 'bg-muted'
                }`}
              >
                2
              </div>
              <span className="ml-2 hidden sm:inline">Payment</span>
            </div>
            <div className="w-12 h-0.5 bg-border" />
            <div
              className={`flex items-center ${
                step >= 3 ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= 3 ? 'bg-primary text-white' : 'bg-muted'
                }`}
              >
                3
              </div>
              <span className="ml-2 hidden sm:inline">Confirm</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle>Customer Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* OTP Login Section */}
                  {!otpSent ? (
                    <div className="bg-primary/5 p-4 rounded-lg">
                      <Label htmlFor="phone">Mobile Number (for OTP Login)</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter 10-digit mobile number"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          maxLength={10}
                        />
                        <Button onClick={handleSendOTP} className="whitespace-nowrap">
                          Send OTP
                        </Button>
                      </div>
                    </div>
                  ) : !otp ? (
                    <div className="bg-primary/5 p-4 rounded-lg">
                      <Label htmlFor="otp">Enter OTP</Label>
                      <div className="flex gap-2 mt-2">
                        <Input
                          id="otp"
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          maxLength={6}
                        />
                        <Button onClick={handleVerifyOTP} className="whitespace-nowrap">
                          Verify OTP
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Demo: Use OTP 123456
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded">
                        <CheckCircle className="w-5 h-5" />
                        <span>Mobile number verified</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="name"
                              className="pl-10"
                              placeholder="Enter your full name"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="email"
                              type="email"
                              className="pl-10"
                              placeholder="your@email.com"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="address">Address *</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="address"
                            className="pl-10"
                            placeholder="Street address"
                            value={formData.address}
                            onChange={(e) =>
                              setFormData({ ...formData, address: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          placeholder="City"
                          value={formData.city}
                          onChange={(e) =>
                            setFormData({ ...formData, city: e.target.value })
                          }
                        />
                      </div>

                      <Separator />

                      <div>
                        <h3 className="font-semibold mb-3">Document Details</h3>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="aadhar">Aadhar Number *</Label>
                            <Input
                              id="aadhar"
                              placeholder="XXXX-XXXX-XXXX"
                              value={formData.aadharNumber}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  aadharNumber: e.target.value,
                                })
                              }
                            />
                          </div>

                          {vehicle.category !== 'Bicycle' && (
                            <div>
                              <Label htmlFor="license">Driving License Number *</Label>
                              <Input
                                id="license"
                                placeholder="DL-XXXXXXXXXX"
                                value={formData.licenseNumber}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    licenseNumber: e.target.value,
                                  })
                                }
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { id: 'upi', name: 'UPI (GPay, PhonePe, Paytm)', icon: '📱' },
                      { id: 'card', name: 'Credit / Debit Card', icon: '💳' },
                      { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
                      { id: 'wallet', name: 'Wallets (Paytm, Mobikwik)', icon: '👛' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          paymentMethod === method.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-2xl mr-3">{method.icon}</span>
                        <span className="font-medium">{method.name}</span>
                      </label>
                    ))}
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Note:</strong> This is a demo. No actual payment will be processed.
                    </p>
                  </div>

                  <Button
                    className="w-full bg-secondary hover:bg-secondary/90"
                    size="lg"
                    onClick={handlePayment}
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Proceed to Pay ₹{totalPrice.toLocaleString('en-IN')}
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-6">
                    Your booking has been successfully confirmed.
                  </p>
                  <div className="bg-muted p-4 rounded-lg mb-6 text-left">
                    <p className="text-sm mb-2">
                      <strong>Booking ID:</strong> BK{Date.now().toString().slice(-6)}
                    </p>
                    <p className="text-sm mb-2">
                      <strong>Vehicle:</strong> {vehicle.name}
                    </p>
                    <p className="text-sm mb-2">
                      <strong>Pickup:</strong> {new Date(pickupDate).toLocaleDateString('en-IN')}
                    </p>
                    <p className="text-sm mb-2">
                      <strong>Return:</strong> {new Date(returnDate).toLocaleDateString('en-IN')}
                    </p>
                    <p className="text-sm">
                      <strong>Total Paid:</strong> ₹{totalPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Confirmation email sent to {formData.email}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link to="/vehicles">
                      <Button variant="outline">Browse More Vehicles</Button>
                    </Link>
                    <Link to="/">
                      <Button className="bg-primary hover:bg-primary/90">Go to Home</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ImageWithFallback
                  src={`https://source.unsplash.com/400x200/?${vehicle.image}`}
                  alt={vehicle.name}
                  className="w-full h-32 object-cover rounded"
                />

                <div>
                  <h3 className="font-semibold">{vehicle.name}</h3>
                  <Badge variant="secondary" className="mt-1">
                    {vehicle.category}
                  </Badge>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pickup Date</span>
                    <span className="font-medium">
                      {new Date(pickupDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Return Date</span>
                    <span className="font-medium">
                      {new Date(returnDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">
                      {days} {days === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Rate per day</span>
                    <span>₹{vehicle.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total ({days} days)</span>
                    <span>₹{(vehicle.price * days).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>
                      -₹
                      {(vehicle.price * days - totalPrice).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between items-center font-semibold text-lg">
                  <span>Total Amount</span>
                  <span className="text-primary">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>

                <div className="bg-yellow-50 p-3 rounded text-xs">
                  <p className="font-semibold mb-1">Security Deposit</p>
                  <p className="text-muted-foreground">
                    ₹{vehicle.deposit.toLocaleString('en-IN')} refundable deposit required at
                    pickup
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
