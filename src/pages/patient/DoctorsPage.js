// src/pages/patient/DoctorsPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { getDoctors } from '../../api/doctors';
import DoctorCard from '../../components/DoctorCard';
import BookingModal from '../../components/BookingModal';
import { 
  Search, 
  Filter, 
  Stethoscope, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  X
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';

const SPECS = ['', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology', 'Gynecology', 'Ophthalmology', 'ENT', 'Psychiatry', 'Oncology', 'General Medicine', 'Surgery', 'Radiology'];

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [pagination, setPag] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [spec, setSpec] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [success, setSuccess] = useState(false);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const d = await getDoctors({ search, specialization: spec, page, limit: 12 });
      setDoctors(d.doctors);
      setPag(d.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, spec, page]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  function handleBook(doc) {
    if (!doc) return;
    setSelected(doc);
    setSuccess(false);
  }

  function handleSuccess() {
    setSelected(null);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Find a Doctor</h1>
          <p className="text-muted-foreground font-medium">Search from our network of qualified healthcare professionals</p>
        </div>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center justify-between animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3 text-emerald-700 font-bold">
            <CheckCircle2 className="w-5 h-5" />
            <span>Appointment booked! Check <a href="/patient/appointments" className="underline decoration-2">My Appointments</a>.</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setSuccess(false)} className="text-emerald-700 hover:bg-emerald-100 rounded-full">
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Filters & Search */}
      <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-visible">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                className="w-full pl-11 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                placeholder="Search by name, department, or keywords..."
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
              />
            </div>
            <div className="lg:w-72 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
                <Filter className="w-5 h-5" />
              </div>
              <select
                className="w-full pl-11 pr-10 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-bold focus:bg-white focus:border-primary transition-all outline-none appearance-none cursor-pointer"
                value={spec}
                onChange={e => { setSpec(e.target.value); setPage(1); }}
              >
                {SPECS.map(s => <option key={s} value={s}>{s || 'All Specializations'}</option>)}
              </select>
            </div>
            <Button size="lg" className="rounded-2xl px-10 font-extrabold h-auto py-4 shadow-lg shadow-primary/25" onClick={fetch}>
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
        <>
          {doctors.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                <Stethoscope className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No doctors found</h3>
              <p className="text-slate-500 font-medium">Try a different search or specialization.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                  Showing <span className="text-foreground">{doctors.length}</span> of <span className="text-foreground">{pagination?.total || 0}</span> doctors
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {doctors.map(d => <DoctorCard key={d.id} doctor={d} onBook={handleBook} />)}
              </div>
            </div>
          )}

          {pagination?.totalPages > 1 && (
            <div className="flex items-center justify-center gap-6 py-8 animate-in fade-in duration-700">
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-xl border-2 font-bold px-4 h-10"
                onClick={() => setPage(p => p - 1)} 
                disabled={page === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-1.5" /> Prev
              </Button>
              <div className="text-sm font-bold text-slate-500">
                Page <span className="text-foreground">{page}</span> of <span className="text-foreground">{pagination.totalPages}</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-xl border-2 font-bold px-4 h-10"
                onClick={() => setPage(p => p + 1)} 
                disabled={page === pagination.totalPages}
              >
                Next <ChevronRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          )}
        </>
      )}

      {selected && <BookingModal doctor={selected} onClose={() => setSelected(null)} onSuccess={handleSuccess} />}
    </div>
  );
}
