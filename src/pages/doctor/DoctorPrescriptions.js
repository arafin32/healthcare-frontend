// src/pages/doctor/DoctorPrescriptions.js
import React, { useState, useEffect } from 'react';
import { getAllPatients } from '../../api/patients';
import { createPrescription, getPatientPrescriptions } from '../../api/prescriptions';
import { 
  Pill, 
  Plus, 
  Trash2, 
  ClipboardList, 
  Calendar, 
  Search, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  User,
  Clock,
  ArrowRight,
  ChevronRight,
  X
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

const DEFAULT_MED = { name: '', dosage: '', frequency: '', duration: '' };

export default function DoctorPrescriptions() {
  const [patients, setPats] = useState([]);
  const [selPat, setSelPat] = useState('');
  const [rxs, setRxs] = useState([]);
  const [rxLoad, setRxLoad] = useState(false);
  const [showForm, setShow] = useState(false);
  const [saving, setSave] = useState(false);
  const [error, setErr] = useState('');
  const [success, setSucc] = useState('');
  const [meds, setMeds] = useState([{ ...DEFAULT_MED }]);
  const [form, setForm] = useState({ diagnosis: '', instructions: '', validUntil: '' });

  useEffect(() => {
    getAllPatients({ limit: 100 })
      .then(d => setPats(d.patients || []))
      .catch(console.error);
  }, []);

  async function loadRxs(pid) {
    setSelPat(pid);
    if (!pid) {
      setRxs([]);
      return;
    }
    setRxLoad(true);
    try {
      const data = await getPatientPrescriptions(pid);
      setRxs(Array.isArray(data) ? data : []);
    } catch {
      setRxs([]);
    } finally {
      setRxLoad(false);
    }
  }

  function addMed() { setMeds(m => [...m, { ...DEFAULT_MED }]); }
  function updateMed(i, k, v) { setMeds(m => m.map((x, idx) => idx === i ? { ...x, [k]: v } : x)); }
  function removeMed(i) { setMeds(m => m.filter((_, idx) => idx !== i)); }

  async function handleCreate(e) {
    e.preventDefault();
    if (!selPat) {
      setErr('Please select a patient first.');
      return;
    }
    setErr('');
    setSave(true);
    try {
      await createPrescription({ 
        patientId: selPat, 
        medications: meds, 
        diagnosis: form.diagnosis, 
        instructions: form.instructions, 
        validUntil: form.validUntil || undefined 
      });
      setSucc('Prescription created successfully!');
      setShow(false);
      setMeds([{ ...DEFAULT_MED }]);
      setForm({ diagnosis: '', instructions: '', validUntil: '' });
      await loadRxs(selPat);
      setTimeout(() => setSucc(''), 4000);
    } catch (err) {
      setErr(err.message);
    } finally {
      setSave(false);
    }
  }

  const selectedPatientData = patients.find(p => p.id === selPat);

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Prescriptions</h1>
          <p className="text-muted-foreground font-medium">Issue and manage digital prescriptions for your patients</p>
        </div>
        <Button 
          size="lg" 
          className="rounded-2xl px-8 shadow-lg hover:shadow-xl transition-all h-14 text-lg font-bold group"
          onClick={() => {
            if (!selPat) {
              alert('Please select a patient first.');
              return;
            }
            setShow(!showForm);
          }}
        >
          <Plus className={`mr-2 w-5 h-5 transition-transform duration-300 ${showForm ? 'rotate-45' : ''}`} />
          New Prescription
        </Button>
      </div>

      {(error || success) && (
        <div className="space-y-4">
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
              <p className="text-sm font-bold text-destructive">{error}</p>
            </div>
          )}
          {success && (
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3 animate-in slide-in-from-top-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-sm font-bold text-emerald-700">{success}</p>
            </div>
          )}
        </div>
      )}

      {/* Patient selector */}
      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                <Search className="w-4 h-4 text-primary" />
                Select Patient
              </label>
              <select 
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer" 
                value={selPat} 
                onChange={e => loadRxs(e.target.value)}
              >
                <option value="">-- Choose a patient from your list --</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}
              </select>
            </div>
            {selectedPatientData && (
              <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-[1.5rem] border border-primary/10">
                <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                  <AvatarFallback className="bg-primary text-white font-bold text-xs">
                    {selectedPatientData.firstName[0]}{selectedPatientData.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-bold text-foreground">{selectedPatientData.firstName} {selectedPatientData.lastName}</div>
                  <div className="text-[10px] font-bold text-primary uppercase tracking-widest">Patient ID: #{selectedPatientData.id}</div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Create prescription form */}
      {showForm && selPat && (
        <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <CardHeader className="px-10 pt-10 pb-2">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-primary" />
              Prescribe for {selectedPatientData?.firstName}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 pt-6">
            <form onSubmit={handleCreate} className="space-y-10">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground ml-1">Clinical Diagnosis</label>
                <input 
                  className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none" 
                  value={form.diagnosis} 
                  onChange={e => setForm(f => ({ ...f, diagnosis: e.target.value }))} 
                  placeholder="e.g. Type 2 Diabetes, Hypertension" 
                  required 
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between px-1">
                  <label className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Pill className="w-4 h-4 text-primary" />
                    Medications List
                  </label>
                  <Button type="button" variant="ghost" size="sm" className="rounded-xl font-bold text-primary hover:bg-primary/5" onClick={addMed}>
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Another
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {meds.map((m, i) => (
                    <div key={i} className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 relative group">
                      <div className="lg:col-span-4 space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Drug Name</label>
                        <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:border-primary transition-all outline-none" placeholder="e.g. Amoxicillin" value={m.name} onChange={e => updateMed(i, 'name', e.target.value)} required />
                      </div>
                      <div className="lg:col-span-2 space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Dosage</label>
                        <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:border-primary transition-all outline-none" placeholder="500mg" value={m.dosage} onChange={e => updateMed(i, 'dosage', e.target.value)} />
                      </div>
                      <div className="lg:col-span-3 space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Frequency</label>
                        <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:border-primary transition-all outline-none" placeholder="Twice daily" value={m.frequency} onChange={e => updateMed(i, 'frequency', e.target.value)} />
                      </div>
                      <div className="lg:col-span-2 space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Duration</label>
                        <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:border-primary transition-all outline-none" placeholder="7 days" value={m.duration} onChange={e => updateMed(i, 'duration', e.target.value)} />
                      </div>
                      <div className="lg:col-span-1 flex items-end justify-end pb-1.5">
                        {meds.length > 1 && (
                          <Button type="button" variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-slate-300 hover:text-destructive hover:bg-destructive/10" onClick={() => removeMed(i)}>
                            <X className="w-5 h-5" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1">Instructions for Patient</label>
                  <textarea 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none resize-none" 
                    rows={3} 
                    value={form.instructions} 
                    onChange={e => setForm(f => ({ ...f, instructions: e.target.value }))} 
                    placeholder="e.g. Take after meals, complete the full course…" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Prescription Valid Until
                  </label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold focus:bg-white focus:border-primary transition-all outline-none" 
                    value={form.validUntil} 
                    onChange={e => setForm(f => ({ ...f, validUntil: e.target.value }))} 
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <Button type="button" variant="ghost" className="rounded-xl px-8" onClick={() => setShow(false)}>Cancel</Button>
                <Button type="submit" size="lg" className="rounded-2xl px-12 font-extrabold shadow-lg shadow-primary/25 group" disabled={saving}>
                  {saving ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Creating...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Issue Prescription</span>
                      <ArrowRight className="ml-1 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Patient's prescriptions */}
      {selPat && (
        <Card className="shadow-sm border-none bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="px-8 pt-8 flex flex-row items-center justify-between border-b border-slate-50 pb-6">
            <CardTitle className="text-xl font-bold flex items-center gap-2 text-foreground">
              <Clock className="w-5 h-5 text-primary" />
              Prescription History
            </CardTitle>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Total {rxs.length} entries
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {rxLoad ? (
              <div className="p-20 flex justify-center"><Loader2 className="w-10 h-10 text-primary animate-spin" /></div>
            ) : rxs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 text-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-200 border border-slate-100">
                  <Pill className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900">No prescriptions found</p>
                  <p className="text-slate-500 font-medium">This patient doesn't have any prescription history yet.</p>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {rxs.map(rx => (
                  <div key={rx.id} className="group p-8 flex items-center gap-6 hover:bg-slate-50/50 transition-all">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10 group-hover:scale-105 transition-transform">
                      <Pill className="w-7 h-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-lg text-foreground group-hover:text-primary transition-colors truncate">{rx.diagnosis}</div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium mt-1">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {new Date(rx.prescriptionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        {rx.validUntil && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                            <span className="flex items-center gap-1.5 text-amber-600"><Clock className="w-3.5 h-3.5" /> Valid until {new Date(rx.validUntil).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        rx.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {rx.status || 'active'}
                      </span>
                      <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 text-slate-300 hover:text-primary hover:bg-primary/5">
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
