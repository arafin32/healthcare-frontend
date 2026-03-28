// src/pages/doctor/DoctorAppointments.js
import React, { useState, useEffect, useCallback } from 'react';
import { getMyAppointments, updateAppointment } from '../../api/appointments';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ClipboardList, 
  ChevronRight,
  Filter,
  MoreVertical,
  Check,
  X,
  FileText,
  Loader2,
  CalendarDays
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

const TABS = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];
const fmtDate = d => new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

export default function DoctorAppointments() {
  const [tab, setTab] = useState('all');
  const [apts, setApts] = useState([]);
  const [load, setLoad] = useState(true);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(null);
  const [noteModal, setNoteModal] = useState(null);
  const [notes, setNotes] = useState('');

  const fetch = useCallback(async () => {
    setLoad(true);
    setErr('');
    try {
      const d = await getMyAppointments(tab !== 'all' ? { status: tab } : {});
      setApts(d.appointments || []);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoad(false);
    }
  }, [tab]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  async function changeStatus(id, status) {
    setBusy(id);
    try {
      await updateAppointment(id, { status });
      fetch();
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(null);
    }
  }

  async function saveNotes(id) {
    setBusy(id);
    try {
      await updateAppointment(id, { notes, status: 'completed' });
      setNoteModal(null);
      fetch();
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Appointments</h1>
          <p className="text-muted-foreground font-medium">Manage and review your patient schedule</p>
        </div>
        <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar">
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
      </div>

      {err && (
        <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl text-destructive font-bold text-center">
          {err}
        </div>
      )}

      {load ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {apts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <CalendarDays className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No {tab !== 'all' ? tab : ''} appointments</h3>
              <p className="text-slate-500 font-medium">Your schedule is currently clear for this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {apts.map(apt => (
                <Card key={apt.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all rounded-[1.5rem] bg-white">
                  <div className="flex flex-col sm:flex-row items-center p-6 gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex flex-col items-center justify-center text-primary border border-primary/10 transition-transform group-hover:scale-105">
                      <span className="text-xl font-bold leading-none">{new Date(apt.appointmentDate).getDate()}</span>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest">{new Date(apt.appointmentDate).toLocaleDateString('en-US', { month: 'short' })}</span>
                    </div>
                    
                    <div className="flex-1 min-w-0 text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-foreground truncate">
                          {apt.patient?.firstName} {apt.patient?.lastName}
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mx-auto sm:mx-0 ${
                          apt.status === 'confirmed' ? 'bg-primary/10 text-primary' : 
                          apt.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          apt.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-sm text-muted-foreground font-medium">
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary/50" /> {apt.appointmentTime}</span>
                        <span className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-primary/50" /> {apt.reason}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {apt.status === 'pending' && (
                        <>
                          <Button 
                            variant="default" 
                            size="sm" 
                            className="rounded-xl h-10 px-4 font-bold bg-primary hover:bg-primary/90"
                            onClick={() => changeStatus(apt.id, 'confirmed')}
                            disabled={busy === apt.id}
                          >
                            <Check className="w-4 h-4 mr-1.5" />
                            Confirm
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="rounded-xl h-10 px-4 font-bold text-destructive hover:bg-destructive/10"
                            onClick={() => changeStatus(apt.id, 'cancelled')}
                            disabled={busy === apt.id}
                          >
                            <X className="w-4 h-4 mr-1.5" />
                            Decline
                          </Button>
                        </>
                      )}
                      {apt.status === 'confirmed' && (
                        <Button 
                          variant="default" 
                          size="sm" 
                          className="rounded-xl h-10 px-6 font-bold bg-primary hover:bg-primary/90"
                          onClick={() => { setNoteModal(apt.id); setNotes(''); }}
                          disabled={busy === apt.id}
                        >
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Complete with notes modal */}
      {noteModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setNoteModal(null)}
        >
          <div 
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-primary/5 p-8 border-b border-primary/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl shadow-sm text-primary border border-primary/10">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-foreground tracking-tight">Complete Appointment</h2>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full hover:bg-white"
                onClick={() => setNoteModal(null)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="p-8 space-y-6">
              <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                Add clinical notes or diagnosis before marking this appointment as completed. This will be visible to the patient.
              </p>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground ml-1">Diagnosis / Notes</label>
                <textarea 
                  className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary transition-all outline-none resize-none" 
                  rows={4} 
                  placeholder="Enter diagnosis, treatment notes, or follow-up advice..." 
                  value={notes} 
                  onChange={e => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="p-8 pt-0 flex items-center gap-4">
              <Button 
                variant="ghost" 
                className="flex-1 h-12 rounded-xl font-bold text-muted-foreground" 
                onClick={() => setNoteModal(null)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-[2] h-12 rounded-xl font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25" 
                onClick={() => saveNotes(noteModal)} 
                disabled={busy === noteModal}
              >
                {busy === noteModal ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </div>
                ) : (
                  'Mark as Completed'
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
