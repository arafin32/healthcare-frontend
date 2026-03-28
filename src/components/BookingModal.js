// src/components/BookingModal.js
import React, { useState } from 'react';
import { createAppointment } from '../api/appointments';
import { 
  X, 
  Calendar, 
  Clock, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  Stethoscope,
  ChevronRight,
  Info
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';

const SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00'];

export default function BookingModal({ doctor, onClose, onSuccess }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const today = new Date().toISOString().split('T')[0];

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!date || !time || !reason.trim()) { 
      setError('Please fill in all fields.'); 
      return; 
    }
    setLoading(true);
    try {
      await createAppointment({ 
        doctorId: doctor.id, 
        appointmentDate: date, 
        appointmentTime: time, 
        reason 
      });
      onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to book. Please try again.');
    } finally { 
      setLoading(false); 
    }
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-primary/5 p-8 border-b border-primary/10 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary border border-primary/10">
              <Stethoscope className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Book Appointment</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-bold text-primary">Dr. {doctor.firstName} {doctor.lastName}</span>
                <span className="text-muted-foreground/30">•</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{doctor.specialization}</span>
              </div>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-white transition-colors"
            onClick={onClose}
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="p-8 sm:p-10">
          {error && (
            <div className="mb-8 bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-destructive">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Date Selection */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-foreground ml-1">
                  <Calendar className="w-4 h-4 text-primary" />
                  Select Date
                </label>
                <input 
                  type="date" 
                  className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" 
                  value={date} 
                  min={today} 
                  onChange={e => setDate(e.target.value)} 
                  required 
                />
                <p className="text-[10px] text-muted-foreground font-medium ml-1 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  Appointments are subject to doctor approval.
                </p>
              </div>

              {/* Time Selection */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-bold text-foreground ml-1">
                  <Clock className="w-4 h-4 text-primary" />
                  Available Slots
                </label>
                <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {SLOTS.map(s => (
                    <button 
                      key={s} 
                      type="button"
                      className={`py-3 rounded-xl text-xs font-bold transition-all border-2 ${
                        time === s 
                          ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105' 
                          : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-slate-200 hover:bg-slate-100'
                      }`}
                      onClick={() => setTime(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reason */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-foreground ml-1">
                <FileText className="w-4 h-4 text-primary" />
                Reason for Visit
              </label>
              <textarea 
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-foreground font-medium placeholder:text-muted-foreground/50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none" 
                rows={3} 
                placeholder="Briefly describe your symptoms or medical concern..." 
                value={reason} 
                onChange={e => setReason(e.target.value)} 
                required 
              />
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
              <Button 
                type="button" 
                variant="ghost" 
                className="flex-1 h-14 rounded-2xl font-bold text-muted-foreground" 
                onClick={onClose} 
                disabled={loading}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="flex-[2] h-14 rounded-2xl text-lg font-extrabold shadow-lg shadow-primary/25 hover:shadow-xl transition-all group" 
                disabled={loading || !time}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Confirm Booking</span>
                    <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
