// src/pages/patient/ProfilePage.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getPatientProfile, updatePatientProfile } from '../../api/patients';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Droplet, 
  UserCheck, 
  Loader2, 
  AlertCircle, 
  CheckCircle2,
  Camera,
  Save,
  Venus,
  Mars
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/Avatar';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    address: '',
    bloodGroup: '',
    dateOfBirth: '',
    gender: '',
  });

  const [loading, setLoad] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getPatientProfile()
      .then((p) => {
        setForm({
          firstName: p?.firstName || '',
          lastName: p?.lastName || '',
          phoneNumber: p?.phoneNumber || '',
          address: p?.address || '',
          bloodGroup: p?.bloodGroup || '',
          dateOfBirth: p?.dateOfBirth ? p.dateOfBirth.split('T')[0] : '',
          gender: p?.gender || '',
        });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoad(false));
  }, []);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const payload = Object.fromEntries(
        Object.entries(form).filter(([_, value]) => value !== '')
      );

      if (payload.dateOfBirth) {
        payload.dateOfBirth = new Date(payload.dateOfBirth).toISOString();
      }

      const updated = await updatePatientProfile(payload);
      refreshUser(updated);

      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Validation failed');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  const initials = `${form.firstName?.[0] || ''}${form.lastName?.[0] || ''}`.toUpperCase();

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500 max-w-4xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">My Profile</h1>
          <p className="text-muted-foreground font-medium">Manage your personal and medical information</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Avatar Card */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-sm border-none bg-white rounded-[2.5rem] overflow-hidden">
            <CardContent className="p-8 text-center space-y-6">
              <div className="relative inline-block group">
                <Avatar className="w-32 h-32 mx-auto border-4 border-slate-50 shadow-xl">
                  <AvatarFallback className="text-4xl font-bold bg-primary text-white">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 p-2.5 bg-white rounded-full shadow-lg border border-slate-100 text-primary hover:bg-primary hover:text-white transition-all">
                  <Camera className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-foreground">
                  {form.firstName} {form.lastName}
                </h3>
                <div className="flex items-center justify-center gap-2 text-muted-foreground font-medium text-sm">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-2">
                <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  Patient
                </span>
                {form.bloodGroup && (
                  <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Droplet className="w-3 h-3" />
                    {form.bloodGroup}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Info Card */}
          <Card className="shadow-sm border-none bg-slate-900 text-white rounded-[2rem] overflow-hidden">
            <CardContent className="p-8 space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary/80">Account Status</h4>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-emerald-400 border border-white/10">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold">Verified Account</div>
                  <div className="text-xs text-slate-400 font-medium">All systems active</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Form Card */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm border-none bg-white rounded-[2.5rem]">
            <CardHeader className="px-10 pt-10 pb-2">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Personal Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 pt-6">
              {error && (
                <div className="mb-8 bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm font-bold text-destructive">{error}</p>
                </div>
              )}

              {success && (
                <div className="mb-8 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-sm font-bold text-emerald-700">{success}</p>
                </div>
              )}

              <form onSubmit={handleSave} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1">First Name</label>
                    <input
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.firstName}
                      onChange={(e) => set('firstName', e.target.value)}
                      placeholder="Enter first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1">Last Name</label>
                    <input
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.lastName}
                      onChange={(e) => set('lastName', e.target.value)}
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.phoneNumber}
                      onChange={(e) => set('phoneNumber', e.target.value)}
                      placeholder="+880 1XXXXXXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.dateOfBirth}
                      onChange={(e) => set('dateOfBirth', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      {form.gender === 'female' ? <Venus className="w-4 h-4 text-pink-500" /> : <Mars className="w-4 h-4 text-blue-500" />}
                      Gender
                    </label>
                    <select
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer"
                      value={form.gender}
                      onChange={(e) => set('gender', e.target.value)}
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-rose-500" />
                      Blood Group
                    </label>
                    <select
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer"
                      value={form.bloodGroup}
                      onChange={(e) => set('bloodGroup', e.target.value)}
                    >
                      <option value="">Select blood group</option>
                      {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Residential Address
                  </label>
                  <textarea
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none resize-none"
                    rows={3}
                    value={form.address}
                    onChange={(e) => set('address', e.target.value)}
                    placeholder="Enter your full home address"
                  />
                </div>

                <div className="pt-4 flex justify-end">
                  <Button
                    type="submit"
                    size="lg"
                    className="rounded-2xl px-10 h-14 text-lg font-extrabold shadow-lg shadow-primary/25 hover:shadow-xl transition-all"
                    disabled={saving}
                  >
                    {saving ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Saving...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Save className="w-5 h-5" />
                        <span>Save Profile</span>
                      </div>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
