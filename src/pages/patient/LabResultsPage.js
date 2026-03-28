// src/pages/patient/LabResultsPage.js
import React, { useState } from 'react';
import { 
  FlaskConical, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  Download, 
  Info,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const DEMO_RESULTS = [
  { id: 1, testName: 'Complete Blood Count (CBC)', date: '2026-02-10', status: 'normal', doctor: 'Dr. Smith', results: [{ test: 'Hemoglobin', value: '14.2 g/dL', ref: '12–17 g/dL', status: 'normal' }, { test: 'WBC', value: '6.8 K/uL', ref: '4.5–11 K/uL', status: 'normal' }, { test: 'Platelets', value: '220 K/uL', ref: '150–400 K/uL', status: 'normal' }] },
  { id: 2, testName: 'Lipid Panel', date: '2026-01-20', status: 'review', doctor: 'Dr. Johnson', results: [{ test: 'Total Cholesterol', value: '215 mg/dL', ref: '<200 mg/dL', status: 'high' }, { test: 'LDL', value: '138 mg/dL', ref: '<130 mg/dL', status: 'high' }, { test: 'HDL', value: '52 mg/dL', ref: '>40 mg/dL', status: 'normal' }, { test: 'Triglycerides', value: '148 mg/dL', ref: '<150 mg/dL', status: 'normal' }] },
  { id: 3, testName: 'Blood Glucose (Fasting)', date: '2026-01-15', status: 'normal', doctor: 'Dr. Patel', results: [{ test: 'Glucose', value: '92 mg/dL', ref: '70–99 mg/dL', status: 'normal' }] },
];

export default function LabResultsPage() {
  const [expanded, setExp] = useState(null);

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Lab Results</h1>
          <p className="text-muted-foreground font-medium">Securely view and manage your diagnostic reports</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-start gap-3 text-blue-700 font-medium">
        <Info className="w-5 h-5 shrink-0 mt-0.5" />
        <p className="text-sm">Lab results are uploaded by your healthcare provider. If a report is missing, please contact your doctor or the laboratory directly.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {DEMO_RESULTS.map(r => (
          <Card key={r.id} className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all rounded-[1.5rem] bg-white">
            <div 
              className="flex flex-col sm:flex-row items-center p-6 gap-6 cursor-pointer" 
              onClick={() => setExp(expanded === r.id ? null : r.id)}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10 transition-transform group-hover:scale-105">
                <FlaskConical className="w-8 h-8" />
              </div>
              
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors truncate">{r.testName}</h3>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-sm text-muted-foreground font-medium">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary/50" /> {new Date(r.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span className="flex items-center gap-1.5"><Stethoscope className="w-4 h-4 text-primary/50" /> {r.doctor}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  r.status === 'normal' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {r.status === 'normal' ? 'Normal' : 'Needs Review'}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full h-10 w-10 text-muted-foreground hover:bg-slate-50"
                  onClick={(e) => { e.stopPropagation(); alert('Download feature coming soon!'); }}
                >
                  <Download className="w-5 h-5" />
                </Button>
                <div className="text-slate-300">
                  {expanded === r.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>
            </div>

            {expanded === r.id && (
              <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="px-6 py-4 font-bold text-slate-500 uppercase tracking-widest text-[10px]">Test Parameter</th>
                        <th className="px-6 py-4 font-bold text-slate-500 uppercase tracking-widest text-[10px]">Result</th>
                        <th className="px-6 py-4 font-bold text-slate-500 uppercase tracking-widest text-[10px]">Reference Range</th>
                        <th className="px-6 py-4 font-bold text-slate-500 uppercase tracking-widest text-[10px] text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {r.results.map((row, i) => (
                        <tr key={i} className="hover:bg-white/50 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-700">{row.test}</td>
                          <td className={`px-6 py-4 font-extrabold ${
                            row.status === 'normal' ? 'text-emerald-600' : 
                            row.status === 'high' ? 'text-rose-600' : 'text-amber-600'
                          }`}>
                            {row.value}
                          </td>
                          <td className="px-6 py-4 text-slate-500 font-medium">{row.ref}</td>
                          <td className="px-6 py-4 text-right">
                            <span className={`inline-flex items-center gap-1.5 font-bold capitalize ${
                              row.status === 'normal' ? 'text-emerald-600' : 
                              row.status === 'high' ? 'text-rose-600' : 'text-amber-600'
                            }`}>
                              {row.status === 'normal' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
