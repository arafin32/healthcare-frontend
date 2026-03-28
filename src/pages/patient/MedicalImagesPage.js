// src/pages/patient/MedicalImagesPage.js
import React, { useState } from 'react';
import { 
  FileImage, 
  Upload, 
  X, 
  Calendar, 
  User, 
  FileText, 
  Download, 
  Check, 
  Info,
  Loader2,
  Plus,
  ImageIcon,
  Search,
  ChevronRight,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

const DEMO_IMAGES = [
  { id: 1, type: 'X-Ray', label: 'Chest X-Ray', date: '2026-01-15', doctor: 'Dr. Patel', note: 'No abnormalities detected. Clear lung fields.', icon: <FileImage className="w-10 h-10" /> },
  { id: 2, type: 'MRI', label: 'Brain MRI', date: '2025-11-20', doctor: 'Dr. Williams', note: 'Normal brain MRI. No evidence of intracranial pathology.', icon: <ImageIcon className="w-10 h-10" /> },
  { id: 3, type: 'CT Scan', label: 'Abdominal CT', date: '2025-09-05', doctor: 'Dr. Chen', note: 'No significant findings. Liver and kidneys appear normal.', icon: <FileImage className="w-10 h-10" /> },
];

const IMG_TYPES = ['X-Ray', 'MRI', 'CT Scan', 'Ultrasound', 'ECG', 'Other'];

export default function MedicalImagesPage() {
  const [images, setImages] = useState(DEMO_IMAGES);
  const [showUp, setShow] = useState(false);
  const [form, setForm] = useState({ type: 'X-Ray', label: '', note: '' });
  const [file, setFile] = useState(null);
  const [uploading, setUpl] = useState(false);
  const [selected, setSel] = useState(null);

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return;
    setUpl(true);
    await new Promise(r => setTimeout(r, 1200));
    setImages(imgs => [...imgs, { 
      id: Date.now(), 
      type: form.type, 
      label: form.label || `${form.type} - ${new Date().toLocaleDateString()}`, 
      date: new Date().toISOString().split('T')[0], 
      doctor: 'Uploaded by you', 
      note: form.note, 
      icon: <FileImage className="w-10 h-10" /> 
    }]);
    setForm({ type: 'X-Ray', label: '', note: '' }); 
    setFile(null); 
    setShow(false); 
    setUpl(false);
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Medical Images</h1>
          <p className="text-muted-foreground font-medium">Manage your diagnostic scans and imaging records</p>
        </div>
        <Button size="lg" className="rounded-2xl px-8 shadow-lg hover:shadow-xl transition-all h-14 text-lg font-bold group" onClick={() => setShow(!showUp)}>
          <Upload className={`mr-2 w-5 h-5 transition-transform duration-300 ${showUp ? 'rotate-180' : ''}`} />
          {showUp ? 'Cancel Upload' : 'Upload Image'}
        </Button>
      </div>

      {showUp && (
        <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <CardHeader className="px-10 pt-10 pb-2">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Upload className="w-5 h-5 text-primary" />
              Upload Medical Record
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 pt-6">
            <form onSubmit={handleUpload} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Image Type</label>
                  <select 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer" 
                    value={form.type} 
                    onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                  >
                    {IMG_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Description</label>
                  <input 
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none" 
                    placeholder="e.g. Left Knee X-Ray" 
                    value={form.label} 
                    onChange={e => setForm(f => ({ ...f, label: e.target.value }))} 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">File Attachment</label>
                <div 
                  className={`border-4 border-dashed rounded-[2rem] p-12 text-center cursor-pointer transition-all ${
                    file ? 'border-emerald-100 bg-emerald-50/50 text-emerald-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-primary/20 hover:bg-primary/5'
                  }`}
                  onClick={() => document.getElementById('img-inp').click()}
                >
                  <input id="img-inp" type="file" accept="image/*,.pdf,.dcm" className="hidden" onChange={e => setFile(e.target.files[0])} />
                  <div className="flex flex-col items-center gap-4">
                    {file ? (
                      <>
                        <div className="p-4 bg-white rounded-2xl shadow-sm"><Check className="w-8 h-8 text-emerald-500" /></div>
                        <div>
                          <p className="font-bold text-lg">{file.name}</p>
                          <p className="text-sm font-medium opacity-70">Ready to upload</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="p-4 bg-white rounded-2xl shadow-sm"><Upload className="w-8 h-8 text-slate-300" /></div>
                        <div>
                          <p className="font-bold text-lg text-slate-600">Click to browse files</p>
                          <p className="text-sm font-medium text-slate-400">JPG, PNG, PDF or DICOM (Max 20MB)</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Additional Notes</label>
                <textarea 
                  className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary transition-all outline-none resize-none" 
                  rows={2} 
                  placeholder="Any details you want to add for reference..." 
                  value={form.note} 
                  onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                />
              </div>

              <div className="flex justify-end gap-4">
                <Button type="button" variant="ghost" className="rounded-xl px-8" onClick={() => setShow(false)}>Cancel</Button>
                <Button type="submit" className="rounded-xl px-10 font-extrabold shadow-lg shadow-primary/25" disabled={!file || uploading}>
                  {uploading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Uploading...</span>
                    </div>
                  ) : 'Start Upload'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map(img => (
          <Card key={img.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all rounded-[2.5rem] bg-white cursor-pointer" onClick={() => setSel(img)}>
            <div className="aspect-[16/10] bg-slate-900 flex items-center justify-center text-primary relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
              <div className="relative transform group-hover:scale-110 transition-transform duration-500">
                {img.icon}
              </div>
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                {img.type}
              </div>
            </div>
            <CardContent className="p-8 space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{img.label}</h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(img.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-600">{img.doctor}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setSel(null)}>
          <div className="relative w-full max-w-3xl bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300" onClick={e => e.stopPropagation()}>
            <div className="absolute top-6 right-6 z-10">
              <Button variant="ghost" size="icon" className="rounded-full bg-black/5 hover:bg-black/10 transition-colors" onClick={() => setSel(null)}>
                <X className="w-6 h-6" />
              </Button>
            </div>

            <div className="aspect-video bg-slate-950 flex items-center justify-center text-primary relative">
              <div className="scale-[2] opacity-50">{selected.icon}</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white/20 font-bold text-8xl pointer-events-none select-none -rotate-12">HealthCare+</div>
              </div>
            </div>

            <div className="p-10 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-extrabold text-foreground tracking-tight">{selected.label}</h2>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">{selected.type}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-sm font-bold text-slate-500 flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(selected.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
                <Button size="lg" className="rounded-2xl px-8 font-extrabold shadow-lg shadow-primary/25" onClick={() => alert('Download feature coming soon!')}>
                  <Download className="w-5 h-5 mr-2" />
                  Download Original
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-[2rem] space-y-3">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    Medical Source
                  </div>
                  <p className="font-bold text-foreground">{selected.doctor}</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-[2rem] space-y-3">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Verification
                  </div>
                  <p className="font-bold text-emerald-600 flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Securely Stored
                  </p>
                </div>
              </div>

              {selected.note && (
                <div className="p-8 bg-blue-50/50 border border-blue-100 rounded-[2rem] space-y-3">
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Doctor's Remarks
                  </div>
                  <p className="text-slate-700 font-medium leading-relaxed italic">"{selected.note}"</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
