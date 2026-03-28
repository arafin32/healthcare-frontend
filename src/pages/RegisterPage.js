// src/pages/RegisterPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  Calendar, 
  Stethoscope, 
  Check, 
  ArrowRight, 
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  Briefcase,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const STEPS = [
  { label: 'Account', icon: <Mail className="w-4 h-4" /> },
  { label: 'Personal', icon: <User className="w-4 h-4" /> },
  { label: 'Professional', icon: <Briefcase className="w-4 h-4" /> }
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '', phoneNumber: '',
    dateOfBirth: '', gender: 'male',
    specialization: '', licenseNumber: '', department: '', qualification: '',
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (step < 2) { 
      setStep(s => s + 1); 
      return; 
    }
    setError('');
    setLoading(true);
    try {
      const payload = { 
        email: form.email, 
        password: form.password, 
        role, 
        firstName: form.firstName, 
        lastName: form.lastName, 
        phoneNumber: form.phoneNumber 
      };
      if (role === 'patient') { 
        payload.dateOfBirth = form.dateOfBirth; 
        payload.gender = form.gender; 
      }
      if (role === 'doctor') { 
        payload.specialization = form.specialization; 
        payload.licenseNumber = form.licenseNumber; 
        payload.department = form.department; 
        payload.qualification = form.qualification; 
      }
      await registerUser(payload);
      await login(form.email, form.password);
      navigate(role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
      setStep(0);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex bg-slate-50 overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 -z-10" />

      {/* Back to Home */}
      <Link to="/" className="absolute top-8 left-8 z-50 group flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
        <div className="p-2 rounded-full bg-white shadow-sm group-hover:bg-primary/10 transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </div>
        Back to Home
      </Link>

      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-24 relative z-10">
        <div className="w-full max-w-2xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex p-4 bg-primary rounded-3xl shadow-xl shadow-primary/20 transition-transform hover:scale-110">
              <img 
                src={process.env.PUBLIC_URL + '/coraline.svg'} 
                alt="HealthCare+" 
                className="w-10 h-10 brightness-0 invert"
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Create your account</h1>
              <p className="text-muted-foreground font-medium">Join our community and take control of your health</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 py-4">
            {STEPS.map((s, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                    i === step 
                      ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-110' 
                      : i < step 
                        ? 'bg-primary/10 border-primary/20 text-primary' 
                        : 'bg-white border-slate-200 text-slate-400'
                  }`}>
                    {i < step ? <Check className="w-5 h-5" /> : s.icon}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${
                    i === step ? 'text-primary' : 'text-slate-400'
                  }`}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-12 h-0.5 rounded-full mb-6 ${
                    i < step ? 'bg-primary' : 'bg-slate-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-destructive">{error}</p>
            </div>
          )}

          <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem] bg-white overflow-hidden">
            <CardContent className="p-8 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                {step === 0 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-4">
                      <label className="text-sm font-bold text-foreground ml-1">I am a...</label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { id: 'patient', label: 'Patient', icon: <User className="w-6 h-6" />, desc: 'Managing my health' },
                          { id: 'doctor', label: 'Doctor', icon: <Stethoscope className="w-6 h-6" />, desc: 'Treating patients' },
                          { id: 'admin', label: 'Admin', icon: <ShieldCheck className="w-6 h-6" />, desc: 'Managing system' }
                        ].map(r => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setRole(r.id)}
                            className={`flex flex-col items-center gap-3 p-6 rounded-3xl border-2 transition-all group ${
                              role === r.id 
                                ? 'bg-primary/5 border-primary text-primary shadow-lg shadow-primary/10' 
                                : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <div className={`p-3 rounded-2xl transition-transform group-hover:scale-110 ${
                              role === r.id ? 'bg-primary text-white' : 'bg-white text-slate-300'
                            }`}>
                              {r.icon}
                            </div>
                            <div className="text-center">
                              <div className="font-bold text-sm tracking-tight">{r.label}</div>
                              <div className="text-[10px] font-medium opacity-70">{r.desc}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground ml-1">Email Address</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                            <Mail className="w-5 h-5" />
                          </div>
                          <input
                            type="email"
                            className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                            placeholder="name@company.com"
                            value={form.email}
                            onChange={e => set('email', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground ml-1">Password</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                            <Lock className="w-5 h-5" />
                          </div>
                          <input
                            type="password"
                            className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={e => set('password', e.target.value)}
                            required
                            minLength={6}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground ml-1">First Name</label>
                        <input
                          className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary transition-all outline-none"
                          placeholder="John"
                          value={form.firstName}
                          onChange={e => set('firstName', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground ml-1">Last Name</label>
                        <input
                          className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary transition-all outline-none"
                          placeholder="Doe"
                          value={form.lastName}
                          onChange={e => set('lastName', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground ml-1">Phone Number</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                          <Phone className="w-5 h-5" />
                        </div>
                        <input
                          type="tel"
                          className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary transition-all outline-none"
                          placeholder="+880 1XXXXXXXXX"
                          value={form.phoneNumber}
                          onChange={e => set('phoneNumber', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {role === 'patient' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-foreground ml-1">Date of Birth</label>
                          <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                              <Calendar className="w-5 h-5" />
                            </div>
                            <input
                              type="date"
                              className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                              value={form.dateOfBirth}
                              onChange={e => set('dateOfBirth', e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-foreground ml-1">Gender</label>
                          <select
                            className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none appearance-none"
                            value={form.gender}
                            onChange={e => set('gender', e.target.value)}
                          >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                    {role === 'doctor' ? (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1">Specialization</label>
                            <input
                              className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                              placeholder="e.g. Cardiology"
                              value={form.specialization}
                              onChange={e => set('specialization', e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1">License Number</label>
                            <input
                              className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                              placeholder="BMDC-XXXXX"
                              value={form.licenseNumber}
                              onChange={e => set('licenseNumber', e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1">Department</label>
                            <input
                              className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                              placeholder="Internal Medicine"
                              value={form.department}
                              onChange={e => set('department', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-foreground ml-1">Qualification</label>
                            <input
                              className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                              placeholder="MBBS, MD"
                              value={form.qualification}
                              onChange={e => set('qualification', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <h4 className="text-lg font-bold text-foreground mb-4">Review your details</h4>
                        <div className="grid grid-cols-1 gap-3">
                          {[
                            { label: 'Email', value: form.email, icon: <Mail className="w-4 h-4" /> },
                            { label: 'Full Name', value: `${form.firstName} ${form.lastName}`, icon: <User className="w-4 h-4" /> },
                            { label: 'Phone', value: form.phoneNumber, icon: <Phone className="w-4 h-4" /> },
                            { label: 'Role', value: role, icon: <UserCheck className="w-4 h-4" />, highlight: true },
                          ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                              <div className="flex items-center gap-3 text-muted-foreground">
                                <div className="p-2 bg-white rounded-lg shadow-sm">{item.icon}</div>
                                <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                              </div>
                              <span className={`text-sm font-bold ${item.highlight ? 'text-primary' : 'text-foreground'}`}>
                                {item.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  {step > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(s => s - 1)}
                      className="sm:w-32 h-14 rounded-2xl font-bold border-2"
                      disabled={loading}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    type="submit"
                    className="flex-1 h-14 rounded-2xl text-lg font-extrabold shadow-lg shadow-primary/25 hover:shadow-xl transition-all group"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Creating account...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span>{step < 2 ? 'Continue' : 'Create Account'}</span>
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-12 pt-8 border-t border-slate-100 text-center">
                <p className="text-muted-foreground font-medium">
                  Already have an account?{' '}
                  <Link to="/login" className="text-primary font-bold hover:underline">Sign in instead</Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
