// src/pages/patient/MedicationsPage.js
import React, { useState } from 'react';
import { 
  Pill, 
  Plus, 
  Clock, 
  Trash2, 
  Check, 
  AlertCircle, 
  Utensils, 
  Calendar,
  X,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const DEMO_MEDS = [
  { id: 1, name: 'Metformin 500mg', freq: 'Twice daily', times: ['08:00', '20:00'], food: 'With meal', remaining: 14, total: 30 },
  { id: 2, name: 'Lisinopril 10mg', freq: 'Once daily', times: ['09:00'], food: 'Any time', remaining: 25, total: 30 },
  { id: 3, name: 'Atorvastatin 20mg', freq: 'Once at night', times: ['22:00'], food: 'After dinner', remaining: 8, total: 30 },
];
const FREQ_OPTS = ['Once daily', 'Twice daily', 'Three times daily', 'Four times daily', 'As needed'];
const FOOD_OPTS = ['Before meal', 'With meal', 'After meal', 'Any time'];

export default function MedicationsPage() {
  const [meds, setMeds] = useState(DEMO_MEDS);
  const [showAdd, setShow] = useState(false);
  const [form, setForm] = useState({ name: '', freq: 'Once daily', times: ['08:00'], food: 'Any time', total: 30 });

  function addMed(e) {
    e.preventDefault();
    setMeds(m => [...m, { id: Date.now(), ...form, remaining: form.total }]);
    setForm({ name: '', freq: 'Once daily', times: ['08:00'], food: 'Any time', total: 30 });
    setShow(false);
  }

  function removeMed(id) { 
    if (window.confirm('Remove this medication from your schedule?')) {
      setMeds(m => m.filter(x => x.id !== id)); 
    }
  }
  
  function markTaken(id) { 
    setMeds(m => m.map(x => x.id === id ? { ...x, remaining: Math.max(0, x.remaining - 1) } : x)); 
  }

  const progress = (m) => Math.round((m.remaining / m.total) * 100);
  const progressColor = (p) => p > 50 ? 'bg-emerald-500' : p > 20 ? 'bg-amber-500' : 'bg-rose-500';

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Medications</h1>
          <p className="text-muted-foreground font-medium">Manage your schedule and track pill supply</p>
        </div>
        <Button size="lg" className="rounded-2xl px-8 shadow-lg hover:shadow-xl transition-all h-14 text-lg font-bold group" onClick={() => setShow(!showAdd)}>
          <Plus className={`mr-2 w-5 h-5 transition-transform duration-300 ${showAdd ? 'rotate-45' : ''}`} />
          {showAdd ? 'Close Form' : 'Add Medication'}
        </Button>
      </div>

      {showAdd && (
        <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <CardHeader className="px-10 pt-10 pb-2">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Pill className="w-5 h-5 text-primary" />
              New Medication
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 pt-6">
            <form onSubmit={addMed} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1">Medication Name & Dosage</label>
                  <input 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none" 
                    placeholder="e.g. Metformin 500mg" 
                    value={form.name} 
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1">Frequency</label>
                  <select 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer" 
                    value={form.freq} 
                    onChange={e => setForm(f => ({ ...f, freq: e.target.value }))}
                  >
                    {FREQ_OPTS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1">Reminder Time</label>
                  <input 
                    type="time" 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none" 
                    value={form.times[0]} 
                    onChange={e => setForm(f => ({ ...f, times: [e.target.value] }))} 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1">Instructions</label>
                  <select 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer" 
                    value={form.food} 
                    onChange={e => setForm(f => ({ ...f, food: e.target.value }))}
                  >
                    {FOOD_OPTS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground ml-1">Supply Count</label>
                  <input 
                    type="number" 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none" 
                    min={1} 
                    value={form.total} 
                    onChange={e => setForm(f => ({ ...f, total: +e.target.value }))} 
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="ghost" className="rounded-xl px-8" onClick={() => setShow(false)}>Cancel</Button>
                <Button type="submit" className="rounded-xl px-10 font-extrabold shadow-lg shadow-primary/25">Add to Schedule</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Daily Schedule */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="shadow-sm border-none bg-slate-900 text-white rounded-[2rem] overflow-hidden">
            <CardHeader className="px-8 pt-8 flex flex-row items-center justify-between">
              <CardTitle className="text-xl font-bold flex items-center gap-2 text-white">
                <Clock className="w-5 h-5 text-primary" />
                Today's Schedule
              </CardTitle>
              <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Sorted by time
              </div>
            </CardHeader>
            <CardContent className="px-4 pb-8">
              <div className="space-y-2 mt-4">
                {meds.flatMap(m => m.times.map(t => ({ ...m, time: t })))
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((m, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                      <div className="w-14 h-14 rounded-xl bg-primary/20 flex flex-col items-center justify-center text-primary border border-primary/20 group-hover:scale-105 transition-transform">
                        <span className="text-sm font-bold leading-none">{m.time}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold group-hover:text-primary transition-colors truncate">{m.name}</div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                          <Utensils className="w-3 h-3" />
                          {m.food}
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="rounded-xl h-9 px-4 font-bold bg-emerald-500 hover:bg-emerald-600 text-white"
                        onClick={() => markTaken(m.id)}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Medications & Inventory */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {meds.map(med => {
              const pct = progress(med);
              const isLow = med.remaining <= 7;
              return (
                <Card key={med.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all rounded-[2rem] bg-white">
                  <CardContent className="p-8 space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{med.name}</h3>
                        <div className="flex flex-wrap gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary uppercase tracking-wider">
                            {med.freq}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-wider">
                            {med.food}
                          </span>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="rounded-full h-8 w-8 text-slate-300 hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeMed(med.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span className="text-slate-400">Supply Inventory</span>
                        <span className={isLow ? 'text-rose-500 animate-pulse' : 'text-slate-600'}>
                          {med.remaining} / {med.total} pills
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${progressColor(pct)}`} 
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      {isLow && (
                        <div className="flex items-center gap-2 p-2 bg-rose-50 rounded-xl text-rose-600 text-[10px] font-bold uppercase tracking-wider">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Low supply — Refill soon!
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <Clock className="w-3 h-3" />
                      Reminders: {med.times.join(', ')}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
