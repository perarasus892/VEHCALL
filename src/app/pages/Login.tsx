import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Phone, ArrowLeft } from 'lucide-react';

export function Login() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();

  const handleSendOTP = () => {
    if (phone.length === 10) {
      setOtpSent(true);
      alert('OTP sent to your mobile (Demo: use 123456)');
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  };

  const handleLogin = () => {
    if (otp === '123456') {
      alert('Login successful!');
      navigate('/');
    } else {
      alert('Invalid OTP. Try 123456 for demo');
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <CardTitle className="text-center text-2xl">Login to RentIndia</CardTitle>
            <p className="text-center text-sm text-muted-foreground">
              Login with your mobile number
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {!otpSent ? (
              <>
                <div>
                  <Label htmlFor="phone">Mobile Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      maxLength={10}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSendOTP}
                  className="w-full bg-secondary hover:bg-secondary/90"
                >
                  Send OTP
                </Button>
              </>
            ) : (
              <>
                <div className="text-center text-sm text-muted-foreground mb-4">
                  OTP sent to +91 {phone}
                </div>
                <div>
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                  />
                </div>
                <p className="text-xs text-muted-foreground">Demo: Use OTP 123456</p>
                <Button
                  onClick={handleLogin}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  Verify & Login
                </Button>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => setOtpSent(false)}
                >
                  Change Number
                </Button>
              </>
            )}

            <div className="text-center text-xs text-muted-foreground pt-4">
              By continuing, you agree to our{' '}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
