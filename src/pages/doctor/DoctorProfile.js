// src/pages/doctor/DoctorProfile.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getDoctorProfile, updateDoctorProfile } from '../../api/doctors';
import { 
  User, 
  Mail, 
  Phone, 
  Stethoscope, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Loader2, 
  AlertCircle, 
  CheckCircle2,
  Camera,
  Save
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

export default function DoctorProfile() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({ 
    firstName: '', 
    lastName: '', 
    phoneNumber: '', 
    specialization: '', 
    department: '', 
    qualification: '', 
    licenseNumber: '' 
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getDoctorProfile()
      .then(p => setForm({ 
        firstName: p.firstName || '', 
        lastName: p.lastName || '', 
        phoneNumber: p.phoneNumber || '', 
        specialization: p.specialization || '', 
        department: p.department || '', 
        qualification: p.qualification || '', 
        licenseNumber: p.licenseNumber || '' 
      }))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const u = await updateDoctorProfile(form);
      refreshUser(u);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.message);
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
          <p className="text-muted-foreground font-medium">Update your professional information and credentials</p>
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
                  Dr. {form.firstName} {form.lastName}
                </h3>
                <div className="flex items-center justify-center gap-2 text-primary font-bold text-sm">
                  <Stethoscope className="w-4 h-4" />
                  {form.specialization || 'Specialist'}
                </div>
                <div className="flex items-center justify-center gap-2 text-muted-foreground font-medium text-xs mt-1">
                  <Mail className="w-3.5 h-3.5" />
                  {user?.email}
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  Doctor
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none bg-slate-900 text-white rounded-[2rem] overflow-hidden">
            <CardContent className="p-8 space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary/80">Credentials</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary border border-white/10">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase">License Number</div>
                    <div className="text-sm font-bold">{form.licenseNumber || 'Not provided'}</div>
                  </div>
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
                <Briefcase className="w-5 h-5 text-primary" />
                Professional Details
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
                      onChange={(e) => setForm(f => ({...f, firstName: e.target.value}))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1">Last Name</label>
                    <input
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.lastName}
                      onChange={(e) => setForm(f => ({...f, lastName: e.target.value}))}
                      required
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
                      onChange={(e) => setForm(f => ({...f, phoneNumber: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      License Number
                    </label>
                    <input
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.licenseNumber}
                      onChange={(e) => setForm(f => ({...f, licenseNumber: e.target.value}))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-primary" />
                      Specialization
                    </label>
                    <input
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.specialization}
                      onChange={(e) => setForm(f => ({...f, specialization: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary" />
                      Department
                    </label>
                    <input
                      className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={form.department}
                      onChange={(e) => setForm(f => ({...f, department: e.target.value}))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Qualifications
                  </label>
                  <input
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none"
                    value={form.qualification}
                    onChange={(e) => setForm(f => ({...f, qualification: e.target.value}))}
                    placeholder="e.g. MBBS, MD, FCPS"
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
                        <span>Save Changes</span>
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
