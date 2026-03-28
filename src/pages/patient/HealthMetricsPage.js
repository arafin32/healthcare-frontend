// src/pages/patient/HealthMetricsPage.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { 
  Activity, 
  Plus, 
  TrendingUp, 
  Calendar, 
  Heart, 
  Droplet, 
  Thermometer, 
  Scale,
  ArrowRight,
  Info,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const SAMPLE_DATA = [
  { date: 'Jan 10', bmi: 24.2, bp_sys: 120, bp_dia: 80, heartRate: 72 },
  { date: 'Jan 20', bmi: 24.0, bp_sys: 118, bp_dia: 78, heartRate: 74 },
  { date: 'Feb 1', bmi: 23.8, bp_sys: 122, bp_dia: 82, heartRate: 70 },
  { date: 'Feb 15', bmi: 23.5, bp_sys: 119, bp_dia: 79, heartRate: 73 },
  { date: 'Mar 1', bmi: 23.4, bp_sys: 117, bp_dia: 77, heartRate: 71 },
  { date: 'Mar 15', bmi: 23.2, bp_sys: 121, bp_dia: 81, heartRate: 75 },
];

const METRIC_INFO = {
  bmi: { label: 'BMI', unit: '', color: '#0D9488', normal: '18.5–24.9', icon: <Scale className="w-5 h-5" /> },
  bp_sys: { label: 'Systolic BP', unit: 'mmHg', color: '#F43F5E', normal: '<120 mmHg', icon: <Droplet className="w-5 h-5" /> },
  bp_dia: { label: 'Diastolic BP', unit: 'mmHg', color: '#8B5CF6', normal: '<80 mmHg', icon: <Droplet className="w-5 h-5" /> },
  heartRate: { label: 'Heart Rate', unit: 'bpm', color: '#F59E0B', normal: '60–100 bpm', icon: <Heart className="w-5 h-5" /> },
};

export default function HealthMetricsPage() {
  const [data, setData] = useState(SAMPLE_DATA);
  const [form, setForm] = useState({ date: '', bmi: '', bp_sys: '', bp_dia: '', heartRate: '' });
  const [showForm, setShow] = useState(false);
  const [activeMetric, setAM] = useState('bmi');

  function logMetric(e) {
    e.preventDefault();
    const entry = { 
      date: form.date, 
      bmi: +form.bmi || null, 
      bp_sys: +form.bp_sys || null, 
      bp_dia: +form.bp_dia || null, 
      heartRate: +form.heartRate || null 
    };
    setData(prev => [...prev, entry].sort((a, b) => new Date(a.date) - new Date(b.date)));
    setForm({ date: '', bmi: '', bp_sys: '', bp_dia: '', heartRate: '' });
    setShow(false);
  }

  const latest = data[data.length - 1];
  const m = METRIC_INFO[activeMetric];

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Health Metrics</h1>
          <p className="text-muted-foreground font-medium">Monitor your vitals and track wellness trends</p>
        </div>
        <Button size="lg" className="rounded-2xl px-8 shadow-lg hover:shadow-xl transition-all h-14 text-lg font-bold group" onClick={() => setShow(!showForm)}>
          <Plus className={`mr-2 w-5 h-5 transition-transform duration-300 ${showForm ? 'rotate-45' : ''}`} />
          Log Vitals
        </Button>
      </div>

      {showForm && (
        <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <CardHeader className="px-10 pt-10 pb-2 text-center sm:text-left">
            <CardTitle className="text-xl font-bold flex items-center justify-center sm:justify-start gap-2">
              <Activity className="w-5 h-5 text-primary" />
              New Entry
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 pt-6">
            <form onSubmit={logMetric} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="space-y-2 lg:col-span-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Date</label>
                  <input type="date" className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-medium focus:bg-white focus:border-primary transition-all outline-none" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">BMI</label>
                  <input type="number" step="0.1" className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-medium focus:bg-white focus:border-primary transition-all outline-none" placeholder="23.5" value={form.bmi} onChange={e => setForm(f => ({ ...f, bmi: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Systolic BP</label>
                  <input type="number" className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-medium focus:bg-white focus:border-primary transition-all outline-none" placeholder="120" value={form.bp_sys} onChange={e => setForm(f => ({ ...f, bp_sys: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Diastolic BP</label>
                  <input type="number" className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-medium focus:bg-white focus:border-primary transition-all outline-none" placeholder="80" value={form.bp_dia} onChange={e => setForm(f => ({ ...f, bp_dia: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Heart Rate</label>
                  <input type="number" className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-medium focus:bg-white focus:border-primary transition-all outline-none" placeholder="72" value={form.heartRate} onChange={e => setForm(f => ({ ...f, heartRate: e.target.value }))} />
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button type="button" variant="ghost" className="rounded-xl px-8" onClick={() => setShow(false)}>Cancel</Button>
                <Button type="submit" className="rounded-xl px-10 font-extrabold shadow-lg shadow-primary/25">Save Entry</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Latest readings grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(METRIC_INFO).map(([k, info]) => (
          <Card 
            key={k} 
            className={`cursor-pointer transition-all duration-300 rounded-[2rem] border-2 group hover:shadow-lg ${
              activeMetric === k ? 'border-primary bg-primary/5' : 'border-transparent bg-white shadow-sm'
            }`}
            onClick={() => setAM(k)}
          >
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl transition-all ${
                  activeMetric === k ? 'bg-primary text-white' : 'bg-slate-50 text-slate-400 group-hover:text-primary group-hover:bg-primary/10'
                }`}>
                  {info.icon}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                  activeMetric === k ? 'bg-primary/20 text-primary' : 'bg-slate-50 text-slate-400'
                }`}>
                  Latest
                </span>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{info.label}</div>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-3xl font-extrabold text-foreground tracking-tight">
                    {latest?.[k] || '—'}
                  </h3>
                  {info.unit && <span className="text-sm font-bold text-slate-400">{info.unit}</span>}
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Normal: {info.normal}</span>
                <ChevronRight className={`w-4 h-4 transition-transform ${activeMetric === k ? 'translate-x-1 text-primary' : 'text-slate-300'}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Visual Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm border-none bg-white rounded-[2.5rem] overflow-hidden">
          <CardHeader className="px-10 pt-10 flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              {m.label} Trend
            </CardTitle>
            <div className="hidden sm:flex gap-2">
              {Object.entries(METRIC_INFO).map(([k, info]) => (
                <button 
                  key={k} 
                  className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeMetric === k ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                  }`}
                  onClick={() => setAM(k)}
                >
                  {info.label}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-10">
            <div className="w-full h-80 mt-8">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={m.color} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={m.color} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '1rem', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey={activeMetric} 
                    stroke={m.color} 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorMetric)" 
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Alerts & Context */}
        <div className="space-y-6">
          <Card className="shadow-sm border-none bg-slate-900 text-white rounded-[2rem] overflow-hidden">
            <CardHeader className="px-8 pt-8">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                Vitals Health Check
              </CardTitle>
            </CardHeader>
            <CardContent className="px-8 pb-8 space-y-4">
              {latest && (latest.bmi > 25 || latest.bmi < 18.5) ? (
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-2">
                    <Scale className="w-3.5 h-3.5" />
                    Weight Alert
                  </div>
                  <p className="text-sm text-slate-300 font-medium">Your BMI ({latest.bmi}) is outside the ideal range. Maintaining a healthy weight reduces cardiovascular risk.</p>
                </div>
              ) : (
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Weight Normal
                  </div>
                  <p className="text-sm text-slate-300 font-medium">Your current BMI is within the recommended healthy range.</p>
                </div>
              )}

              {latest && latest.bp_sys > 130 ? (
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                  <div className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-2">
                    <Droplet className="w-3.5 h-3.5" />
                    BP Alert
                  </div>
                  <p className="text-sm text-slate-300 font-medium">Your systolic BP ({latest.bp_sys}) is elevated. We recommend scheduling a consultation soon.</p>
                </div>
              ) : (
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    BP Normal
                  </div>
                  <p className="text-sm text-slate-300 font-medium">Your blood pressure readings are stable and within healthy limits.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none bg-white rounded-[2rem]">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Info className="w-6 h-6" />
                </div>
                <div className="font-bold text-foreground">Need a checkup?</div>
              </div>
              <p className="text-sm text-muted-foreground font-medium mb-6">Talk to a specialist about your metrics and get a personalized health plan.</p>
              <Link to="/patient/doctors" className="block">
                <Button variant="outline" className="w-full rounded-xl h-12 font-bold border-2 border-primary/20 text-primary hover:bg-primary/5 transition-all">
                  Book Consultation
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
