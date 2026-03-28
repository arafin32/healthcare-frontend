// src/pages/patient/PrescriptionsPage.js
import React, { useState, useEffect } from 'react';
import { getMyPrescriptions } from '../../api/prescriptions';
import { 
  Pill, 
  Calendar, 
  User, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  ClipboardCheck, 
  Clock, 
  AlertCircle,
  Loader2,
  Stethoscope,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const fmtDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export default function PrescriptionsPage() {
  const [rxs, setRxs] = useState([]);
  const [loading, setLoad] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExp] = useState(null);

  useEffect(() => {
    getMyPrescriptions()
      .then(d => setRxs(d.prescriptions || []))
      .catch(e => setError(e.message))
      .finally(() => setLoad(false));
  }, []);

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Prescriptions</h1>
          <p className="text-muted-foreground font-medium">Access your digital prescriptions and treatment plans</p>
        </div>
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
          {rxs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <ClipboardCheck className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No prescriptions yet</h3>
              <p className="text-slate-500 font-medium">Your prescriptions will appear here after your consultation.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {rxs.map(rx => (
                <Card key={rx.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all rounded-[1.5rem] bg-white">
                  <div 
                    className="flex flex-col md:flex-row items-center p-6 gap-6 cursor-pointer" 
                    onClick={() => setExp(expanded === rx.id ? null : rx.id)}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10 transition-transform group-hover:scale-105">
                      <Pill className="w-8 h-8" />
                    </div>
                    
                    <div className="flex-1 min-w-0 text-center md:text-left">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors truncate">{rx.diagnosis}</h3>
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1 text-sm text-muted-foreground font-medium">
                        <span className="flex items-center gap-1.5"><Stethoscope className="w-4 h-4 text-primary/50" /> Dr. {rx.doctor?.firstName} {rx.doctor?.lastName}</span>
                        <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary/50" /> {fmtDate(rx.prescriptionDate)}</span>
                        {rx.validUntil && <span className="flex items-center gap-1.5 text-amber-600"><Clock className="w-4 h-4" /> Valid until {fmtDate(rx.validUntil)}</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                        {rx.status || 'Active'}
                      </span>
                      <div className="text-slate-300">
                        {expanded === rx.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                  </div>

                  {expanded === rx.id && (
                    <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                      <div className="bg-slate-50 rounded-2xl border border-slate-100 p-8 space-y-8">
                        {rx.medications && (
                          <div className="space-y-4">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                              <Pill className="w-3.5 h-3.5" />
                              Prescribed Medications
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {Array.isArray(rx.medications) ? rx.medications.map((m, i) => (
                                <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm group/med hover:border-primary/30 transition-colors">
                                  <div className="font-bold text-foreground group-hover/med:text-primary transition-colors">{m.name}</div>
                                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground font-medium">
                                    <span className="bg-slate-100 px-2 py-0.5 rounded uppercase">{m.dosage}</span>
                                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                                    <span>{m.frequency}</span>
                                    {m.duration && (
                                      <>
                                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                                        <span>{m.duration}</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              )) : (
                                <div className="text-sm text-slate-500 font-medium italic">Data format error: {JSON.stringify(rx.medications)}</div>
                              )}
                            </div>
                          </div>
                        )}

                        {rx.instructions && (
                          <div className="space-y-4 pt-4 border-t border-slate-200">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                              <FileText className="w-3.5 h-3.5" />
                              Special Instructions
                            </h4>
                            <p className="text-slate-700 font-medium leading-relaxed bg-white/50 p-4 rounded-xl border border-slate-100 italic">
                              "{rx.instructions}"
                            </p>
                          </div>
                        )}

                        <div className="flex justify-end pt-4">
                          <Button variant="outline" className="rounded-xl font-bold border-2" onClick={() => alert('Printing feature coming soon!')}>
                            Print Prescription
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
