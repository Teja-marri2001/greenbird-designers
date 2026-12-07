import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';

export const LoginPage = () => {
  const { login, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // If already authenticated, redirect to dashboard or intended route
  const destination = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate(destination, { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate, destination]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.email.trim() || !formData.password) {
      setErrorMessage('Please provide both email and password.');
      return;
    }

    try {
      setSubmitting(true);
      await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate(destination, { replace: true });
    } catch (err) {
      setErrorMessage(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F8F6F0] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#15372B] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#10271F] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#15372B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#C5A04A]/5 rounded-full blur-2xl pointer-events-none" />

      {/* Main Login Card */}
      <div className="w-full max-w-md bg-white border border-[#DCE6DD] rounded-3xl shadow-xl p-8 relative z-10 animate-fadeIn">
        {/* Atelier Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#15372B] flex items-center justify-center text-white font-bold text-xl shadow-md mb-4 border border-[#C5A04A]">
            GB
          </div>
          <span className="text-[11px] uppercase tracking-widest text-[#C5A04A] font-bold font-mono">
            Atelier Administration
          </span>
          <h1 className="text-2xl font-bold text-[#15372B] tracking-wide mt-1 font-serif">
            GreenBird Designers
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Sign in to manage custom creations & atelier workflows
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-700 text-xs">
            <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">{errorMessage}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5" autoComplete="on">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-bold text-[#15372B] uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                name="email"
                autoComplete="username email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="admin@greenbirddesigners.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[#F8F6F0] border border-[#DCE6DD] rounded-xl text-sm text-[#15372B] placeholder-gray-400 focus:outline-none focus:border-[#C5A04A] focus:bg-white transition-all font-sans"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold text-[#15372B] uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-[#F8F6F0] border border-[#DCE6DD] rounded-xl text-sm text-[#15372B] placeholder-gray-400 focus:outline-none focus:border-[#C5A04A] focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-xl bg-[#15372B] hover:bg-[#10271F] active:bg-[#0c1f18] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Sign In to Console</span>
            )}
          </button>
        </form>

        {/* Security Assurance Badge */}
        <div className="mt-8 pt-6 border-t border-[#DCE6DD] flex items-center justify-center gap-2 text-gray-500 text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Protected with HttpOnly Cookie Security</span>
        </div>
      </div>

      <footer className="mt-6 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} GreenBird Designers Atelier. Authorized personnel only.
      </footer>
    </div>
  );
};

export default LoginPage;
