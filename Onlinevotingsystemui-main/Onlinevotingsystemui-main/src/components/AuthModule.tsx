import React, { useState } from 'react';
import { Shield, Lock, Mail, User, Key, RefreshCw, Eye, EyeOff } from 'lucide-react';

interface AuthModuleProps {
  onLogin: (user: any) => void;
}

export default function AuthModule({ onLogin }: AuthModuleProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    voterId: '',
    email: '',
    password: '',
    confirmPassword: '',
    otp: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [errors, setErrors] = useState<any>({});
  const [showOtpStep, setShowOtpStep] = useState(false);

  // Generate random captcha
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
  };

  React.useEffect(() => {
    generateCaptcha();
  }, []);

  // Password strength calculator
  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];

  const validateForm = () => {
    const newErrors: any = {};

    if (!isLogin && !formData.voterId) {
      newErrors.voterId = 'Voter ID is required';
    }
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!isLogin && formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (captchaInput.toLowerCase() !== captcha.toLowerCase()) {
      newErrors.captcha = 'CAPTCHA is incorrect';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (!isLogin) {
      setShowOtpStep(true);
      return;
    }

    // Mock login - check credentials
    if (formData.email === 'admin@voting.gov' && formData.password === 'admin123') {
      onLogin({ 
        email: formData.email, 
        role: 'admin',
        name: 'Admin User'
      });
    } else if (formData.email === 'voter@example.com' && formData.password === 'voter123') {
      onLogin({ 
        email: formData.email, 
        voterId: 'VTR2024001',
        role: 'voter',
        name: 'John Doe'
      });
    } else {
      setErrors({ submit: 'Invalid credentials' });
    }
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.otp === '123456') {
      onLogin({ 
        email: formData.email, 
        voterId: formData.voterId,
        role: 'voter',
        name: 'New Voter'
      });
    } else {
      setErrors({ otp: 'Invalid OTP' });
    }
  };

  return (
    <div className="h-screen overflow-auto bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-4 rounded-3xl shadow-lg">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Secure Voting</h1>
          <p className="text-gray-600">Mobile Voting App</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6">
          {!showOtpStep ? (
            <>
              {/* Toggle Login/Register */}
              <div className="flex rounded-2xl bg-gray-100 p-1 mb-6">
                <button
                  type="button"
                  className={`flex-1 py-3 px-4 rounded-xl transition-all font-semibold ${
                    isLogin ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'
                  }`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={`flex-1 py-3 px-4 rounded-xl transition-all font-semibold ${
                    !isLogin ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'
                  }`}
                  onClick={() => setIsLogin(false)}
                >
                  Register
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Voter ID - Registration only */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Voter ID
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        value={formData.voterId}
                        onChange={(e) => setFormData({ ...formData, voterId: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                        placeholder="Enter your Voter ID"
                      />
                    </div>
                    {errors.voterId && <p className="text-red-500 text-xs mt-1 ml-1">{errors.voterId}</p>}
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full pl-12 pr-14 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 active:text-gray-600 p-2"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
                  
                  {/* Password Strength Indicator */}
                  {!isLogin && formData.password && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[0, 1, 2, 3].map((index) => (
                          <div
                            key={index}
                            className={`h-2 flex-1 rounded-full ${
                              index < passwordStrength ? strengthColors[passwordStrength - 1] : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      {passwordStrength > 0 && (
                        <p className="text-xs text-gray-600 ml-1">
                          Strength: {strengthLabels[passwordStrength - 1]}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Confirm Password - Registration only */}
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                        placeholder="Confirm password"
                      />
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 ml-1">{errors.confirmPassword}</p>}
                  </div>
                )}

                {/* CAPTCHA */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CAPTCHA Verification
                  </label>
                  <div className="flex gap-2 mb-2">
                    <div className="bg-gray-200 px-6 py-4 rounded-2xl font-mono text-xl tracking-wider select-none border-2 border-gray-300 flex-1 text-center">
                      {captcha}
                    </div>
                    <button
                      type="button"
                      onClick={generateCaptcha}
                      className="p-4 bg-blue-100 active:bg-blue-200 rounded-2xl transition-colors"
                      title="Refresh CAPTCHA"
                    >
                      <RefreshCw className="w-6 h-6 text-blue-600" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="Enter CAPTCHA"
                  />
                  {errors.captcha && <p className="text-red-500 text-xs mt-1 ml-1">{errors.captcha}</p>}
                </div>

                {/* Error Message */}
                {errors.submit && (
                  <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm">
                    {errors.submit}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 active:bg-blue-700 text-white font-semibold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-200"
                >
                  <Key className="w-5 h-5" />
                  {isLogin ? 'Sign In' : 'Register'}
                </button>
              </form>

              {/* Demo Credentials */}
              <div className="mt-6 p-4 bg-blue-50 rounded-2xl border-2 border-blue-200">
                <p className="text-sm font-semibold text-blue-900 mb-2">Demo Credentials:</p>
                <div className="text-xs text-blue-800 space-y-1">
                  <p><strong>Voter:</strong> voter@example.com / voter123</p>
                  <p><strong>Admin:</strong> admin@voting.gov / admin123</p>
                </div>
              </div>
            </>
          ) : (
            /* OTP Verification Step */
            <form onSubmit={handleOtpVerify} className="space-y-5">
              <div className="text-center mb-4">
                <div className="bg-green-100 p-4 rounded-3xl inline-flex mb-4">
                  <Mail className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Email</h3>
                <p className="text-sm text-gray-600">
                  We've sent a 6-digit code to<br/><strong>{formData.email}</strong>
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={formData.otp}
                  onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                  className="w-full px-4 py-5 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-3xl tracking-[0.5em] font-semibold"
                  placeholder="------"
                  maxLength={6}
                />
                {errors.otp && <p className="text-red-500 text-xs mt-1 text-center">{errors.otp}</p>}
              </div>

              <p className="text-xs text-center text-gray-600 bg-amber-50 border border-amber-200 rounded-2xl py-3">
                Demo OTP: <strong className="font-mono text-base">123456</strong>
              </p>

              <button
                type="submit"
                className="w-full bg-blue-600 active:bg-blue-700 text-white font-semibold py-4 rounded-2xl transition-colors shadow-lg shadow-blue-200 text-lg"
              >
                Verify & Continue
              </button>

              <button
                type="button"
                onClick={() => setShowOtpStep(false)}
                className="w-full text-blue-600 active:text-blue-700 font-semibold py-3"
              >
                Back to Registration
              </button>
            </form>
          )}
        </div>

        {/* Security Notice */}
        <div className="mt-6 text-center text-xs text-gray-600 px-4">
          <p>🔒 Your data is encrypted and secure</p>
          <p className="mt-1">Protected by government-grade security</p>
        </div>
      </div>
    </div>
  );
}
