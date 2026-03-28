// src/pages/patient/AppointmentsPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getMyAppointments, cancelAppointment } from '../../api/appointments';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ClipboardList, 
  ChevronRight,
  Plus,
  MoreVertical,
  X,
  FileText,
  Loader2,
  CalendarDays,
  Stethoscope,
  AlertCircle
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

const TABS = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];
const fmtDate = d => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });

export default function AppointmentsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('all');
  const [apts, setApts] = useState([]);
  const [loading, setLoad] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(null);

  useEffect(() => { if (!user) navigate('/login'); }, [user, navigate]);

  const loadData = useCallback(async () => {
    setLoad(true);
    setError('');
    try {
      const p = tab !== 'all' ? { status: tab } : {};
      const d = await getMyAppointments(p);
      setApts(d.appointments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoad(false);
    }
  }, [tab]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function doCancel(id) {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    setBusy(id);
    try {
      await cancelAppointment(id);
      loadData();
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">My Appointments</h1>
          <p className="text-muted-foreground font-medium">View and manage your scheduled healthcare visits</p>
        </div>
        <Link to="/patient/doctors">
          <Button size="lg" className="rounded-2xl px-8 shadow-lg hover:shadow-xl transition-all h-14 text-lg font-bold group">
            <Plus className="mr-2 w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            New Appointment
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar max-w-fit">
        {TABS.map(t => (
          <button
            key={t}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
              tab === t 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
            }`}
            onClick={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
          <p className="text-sm font-bold text-destructive">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {apts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <CalendarDays className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No {tab !== 'all' ? tab : ''} appointments</h3>
              <p className="text-slate-500 font-medium mb-6">You haven't booked any appointments in this category.</p>
              <Link to="/patient/doctors">
                <Button variant="outline" className="rounded-xl font-bold">Find a Doctor</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {apts.map(apt => (
                <Card key={apt.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all rounded-[1.5rem] bg-white">
                  <div className="flex flex-col md:flex-row items-center p-6 gap-6">
                    {/* Date Block */}
                    <div className="w-16 h-20 rounded-2xl bg-primary flex flex-col items-center justify-center text-white shadow-lg shadow-primary/20 shrink-0 group-hover:scale-105 transition-transform">
                      <span className="text-2xl font-extrabold leading-none">{new Date(apt.appointmentDate).getDate()}</span>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest mt-1 opacity-80">{new Date(apt.appointmentDate).toLocaleDateString('en-US', { month: 'short' })}</span>
                      <div className="mt-2 w-full border-t border-white/20 pt-1 text-[9px] font-bold">{apt.appointmentTime}</div>
                    </div>
                    
                    {/* Info */}
                    <div className="flex-1 min-w-0 text-center md:text-left space-y-1">
                      <div className="flex flex-col md:flex-row md:items-center gap-2">
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors truncate">
                          Dr. {apt.doctor?.firstName} {apt.doctor?.lastName}
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mx-auto md:mx-0 ${
                          apt.status === 'confirmed' ? 'bg-primary/10 text-primary' : 
                          apt.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          apt.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 text-sm text-muted-foreground font-medium">
                        <span className="flex items-center gap-1.5 text-primary font-bold"><Stethoscope className="w-4 h-4 text-primary/50" /> {apt.doctor?.specialization}</span>
                        <span className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-primary/50" /> {apt.reason}</span>
                      </div>
                      <div className="text-xs text-muted-foreground pt-1">{fmtDate(apt.appointmentDate)}</div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      {['pending', 'confirmed'].includes(apt.status) ? (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="rounded-xl h-10 px-6 font-bold text-destructive hover:bg-destructive/10"
                          onClick={() => doCancel(apt.id)}
                          disabled={busy === apt.id}
                        >
                          {busy === apt.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <X className="w-4 h-4 mr-1.5" />}
                          Cancel
                        </Button>
                      ) : apt.status === 'completed' ? (
                        <Button variant="ghost" size="sm" className="rounded-xl h-10 px-6 font-bold text-emerald-600 hover:bg-emerald-50">
                          View Notes
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
