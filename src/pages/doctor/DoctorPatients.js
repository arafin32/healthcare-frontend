// src/pages/doctor/DoctorPatients.js
import React, { useState, useEffect, useCallback } from 'react';
import { getAllPatients, getPatientById } from '../../api/patients';
import { getPatientPrescriptions } from '../../api/prescriptions';
import { 
  Users, 
  Search, 
  ArrowRight, 
  Loader2, 
  Mail, 
  Phone, 
  Calendar, 
  Droplet, 
  UserCheck, 
  FileText,
  X,
  ChevronRight,
  Stethoscope,
  AlertCircle,
  Pill
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

export default function DoctorPatients() {
  const [patients, setPats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detLoad, setDL] = useState(false);
  const [rxs, setRxs] = useState([]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const d = await getAllPatients({ search });
      setPats(d.patients || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function openPatient(id) {
    setSelected(id);
    setDL(true);
    try {
      const [pat, prescriptions] = await Promise.all([
        getPatientById(id),
        getPatientPrescriptions(id).catch(() => [])
      ]);
      setDetail(pat);
      setRxs(Array.isArray(prescriptions) ? prescriptions : []);
    } catch (e) {
      alert(e.message);
    } finally {
      setDL(false);
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">My Patients</h1>
          <p className="text-muted-foreground font-medium">Access and manage patient medical records</p>
        </div>
      </div>

      {/* Search Row */}
      <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-visible">
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1 relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                <Search className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" 
                placeholder="Search patients by name or phone number…" 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
              />
            </div>
            <Button size="lg" className="rounded-2xl px-10 font-extrabold h-auto py-4 shadow-lg shadow-primary/25" onClick={loadData}>
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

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
          {patients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <Users className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No patients found</h3>
              <p className="text-slate-500 font-medium">Try a different search term.</p>
            </div>
          ) : (
            <Card className="shadow-sm border-none bg-white rounded-[2rem] overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Patient</th>
                        <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Email</th>
                        <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Phone</th>
                        <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Gender</th>
                        <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Blood Group</th>
                        <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {patients.map(p => (
                        <tr key={p.id} className="group hover:bg-slate-50/50 transition-colors">
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                              <Avatar className="w-10 h-10 border-2 border-white shadow-sm transition-transform group-hover:scale-105">
                                <AvatarFallback className="bg-primary/5 text-primary font-bold text-xs">
                                  {p.firstName?.[0]}{p.lastName?.[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div className="font-bold text-foreground">
                                {p.firstName} {p.lastName}
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <div className="text-sm text-slate-500 font-medium">
                              {p.user?.email}
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <div className="text-sm text-slate-500 font-medium">
                              {p.phoneNumber}
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <span className="text-sm font-bold text-foreground capitalize">
                              {p.gender}
                            </span>
                          </td>
                          <td className="px-8 py-5">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              p.bloodGroup ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-400'
                            }`}>
                              {p.bloodGroup || 'N/A'}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="rounded-xl h-9 px-4 font-bold text-primary hover:bg-primary/5"
                              onClick={() => openPatient(p.id)}
                            >
                              View Record
                              <ChevronRight className="ml-1.5 w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Patient detail modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => { setSelected(null); setDetail(null); setRxs([]); }}>
          <div className="relative w-full max-w-3xl bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300" onClick={e => e.stopPropagation()}>
            <div className="bg-primary/5 p-8 border-b border-primary/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="w-14 h-14 border-4 border-white shadow-lg">
                  <AvatarFallback className="bg-primary text-white font-bold text-xl">
                    {detail ? `${detail.firstName?.[0]}${detail.lastName?.[0]}` : <Loader2 className="w-6 h-6 animate-spin" />}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
                    {detLoad ? 'Loading patient records...' : `${detail?.firstName} ${detail?.lastName}`}
                  </h2>
                  {!detLoad && <p className="text-sm font-bold text-primary">Patient ID: #{detail?.id}</p>}
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white" onClick={() => { setSelected(null); setDetail(null); setRxs([]); }}>
                <X className="w-6 h-6" />
              </Button>
            </div>

            {detLoad ? (
              <div className="p-20 flex justify-center"><Loader2 className="w-10 h-10 text-primary animate-spin" /></div>
            ) : detail && (
              <div className="p-8 sm:p-10 space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Email', value: detail.user?.email, icon: <Mail className="w-4 h-4" /> },
                    { label: 'Phone', value: detail.phoneNumber, icon: <Phone className="w-4 h-4" /> },
                    { label: 'Gender', value: detail.gender, icon: <Users className="w-4 h-4" />, capitalize: true },
                    { label: 'Blood Group', value: detail.bloodGroup || 'N/A', icon: <Droplet className="w-4 h-4 text-rose-500" /> },
                    { label: 'Birth Date', value: detail.dateOfBirth ? new Date(detail.dateOfBirth).toLocaleDateString() : 'N/A', icon: <Calendar className="w-4 h-4" /> },
                    { label: 'Address', value: detail.address || 'N/A', icon: <FileText className="w-4 h-4" /> },
                  ].map((item, i) => (
                    <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        {item.icon}
                        {item.label}
                      </div>
                      <div className={`text-sm font-bold text-foreground truncate ${item.capitalize ? 'capitalize' : ''}`}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-1">
                    <FileText className="w-4 h-4 text-primary" />
                    Prescription History
                  </h4>
                  {rxs.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-100 text-sm font-medium text-slate-400 italic">
                      No prescriptions on record for this patient.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {rxs.map(rx => (
                        <div key={rx.id} className="group p-5 bg-white border border-slate-200 rounded-[1.5rem] flex items-center justify-between hover:shadow-md hover:border-primary/30 transition-all">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                              <Pill className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="font-bold text-foreground group-hover:text-primary transition-colors">{rx.diagnosis}</div>
                              <div className="text-xs text-muted-foreground font-medium">{new Date(rx.prescriptionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                            </div>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            rx.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                          }`}>
                            {rx.status || 'active'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
