// src/pages/LoginPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Stethoscope, 
  Heart,
  ChevronLeft,
  User
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      if (user.role === 'doctor') navigate('/doctor/dashboard');
      else if (user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/patient/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  }

  const features = [
    { icon: <Stethoscope className="w-5 h-5" />, text: 'Find & book doctors instantly' },
    { icon: <Activity className="w-5 h-5" />, text: 'View lab results & prescriptions' },
    { icon: <Heart className="w-5 h-5" />, text: 'Track health metrics & vitals' },
    { icon: <ShieldCheck className="w-5 h-5" />, text: 'Secure medical record storage' },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 overflow-hidden">
      {/* Back to Home */}
      <Link to="/" className="absolute top-8 left-8 z-50 group flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
        <div className="p-2 rounded-full bg-white shadow-sm group-hover:bg-primary/10 transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </div>
        Back to Home
      </Link>

      {/* Left Side: Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-24 bg-white relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
        
        <div className="w-full max-w-md space-y-10 relative z-10">
          {/* Logo */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-primary rounded-3xl shadow-xl shadow-primary/20 transition-transform hover:scale-105">
              <img 
                src={process.env.PUBLIC_URL + '/coraline.svg'} 
                alt="HealthCare+" 
                className="w-10 h-10 brightness-0 invert"
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Welcome back</h1>
              <p className="text-muted-foreground font-medium">Please enter your details to sign in</p>
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-destructive">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground ml-1">Email address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="name@company.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-bold text-foreground">Password</label>
                  <Link to="#" className="text-xs font-bold text-primary hover:underline">Forgot password?</Link>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 rounded-2xl text-lg font-extrabold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all group"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-muted-foreground font-medium">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-bold hover:underline">Create one now</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side: Decorative */}
      <div className="hidden lg:flex flex-1 relative bg-slate-900 overflow-hidden items-center justify-center p-12">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-96 h-96 border-4 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-64 h-64 border-2 border-white/50 rounded-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-slate-900/50" />
        
        <div className="relative z-10 max-w-lg space-y-12 text-center">
          <div className="space-y-6">
            <div className="inline-flex p-4 bg-primary/20 backdrop-blur-xl rounded-[2rem] text-primary border border-primary/20">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <h2 className="text-5xl font-extrabold text-white tracking-tight leading-tight">
              Your health, <br />
              <span className="text-primary">in one place.</span>
            </h2>
            <p className="text-xl text-slate-300 leading-relaxed font-medium">
              Experience the next generation of healthcare management. Secure, simple, and tailored for you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-4 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl group hover:bg-white/10 transition-all duration-300">
                <div className="p-3 bg-primary/20 rounded-2xl text-primary transition-transform group-hover:scale-110">
                  {f.icon}
                </div>
                <span className="text-sm font-bold text-slate-100">{f.text}</span>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <div className="flex items-center justify-center -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-primary">
                  <User className="w-6 h-6" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-slate-900 bg-primary flex items-center justify-center text-xs font-bold text-white">
                +2k
              </div>
            </div>
            <p className="mt-4 text-sm font-bold text-slate-400 uppercase tracking-widest">Trusted by 2,000+ patients</p>
          </div>
        </div>
      </div>
    </div>
  );
}
