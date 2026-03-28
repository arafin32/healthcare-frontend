// src/components/DoctorCard.js
import React from 'react';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Avatar, AvatarFallback } from './ui/Avatar';
import { GraduationCap, Building2, CalendarCheck, CheckCircle2, XCircle } from 'lucide-react';

const SPEC_COLORS = {
  Cardiology: 'text-rose-600 bg-rose-50 border-rose-100',
  Neurology: 'text-purple-600 bg-purple-50 border-purple-100',
  Pediatrics: 'text-amber-600 bg-amber-50 border-amber-100',
  Dermatology: 'text-pink-600 bg-pink-50 border-pink-100',
  Orthopedics: 'text-blue-600 bg-blue-50 border-blue-100',
  Oncology: 'text-emerald-600 bg-emerald-50 border-emerald-100',
};

export default function DoctorCard({ doctor, onBook }) {
  const name = `Dr. ${doctor.firstName} ${doctor.lastName}`;
  const isAvailable = doctor.user?.isActive !== false;
  const specStyle = SPEC_COLORS[doctor.specialization] || 'text-primary bg-primary/5 border-primary/10';
  const initials = `${doctor.firstName?.[0] || ''}${doctor.lastName?.[0] || ''}`;

  return (
    <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] bg-white">
      <CardContent className="p-0">
        <div className="relative h-32 bg-gradient-to-br from-primary/5 to-primary/20">
          <div className="absolute -bottom-10 left-6">
            <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
              <AvatarFallback className="bg-primary text-white text-xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="absolute top-4 right-4">
            <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
              isAvailable 
                ? 'bg-green-500/10 text-green-700 border-green-200' 
                : 'bg-rose-500/10 text-rose-700 border-rose-200'
            }`}>
              {isAvailable ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
              {isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>

        <div className="pt-12 px-6 pb-6 space-y-4">
          <div>
            <h3 className="text-xl font-extrabold text-foreground tracking-tight group-hover:text-primary transition-colors">
              {name}
            </h3>
            <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-[11px] font-bold border ${specStyle}`}>
              {doctor.specialization}
            </span>
          </div>

          <div className="space-y-2">
            {doctor.department && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="w-4 h-4 text-primary/60 shrink-0" />
                <span className="text-sm font-medium truncate">{doctor.department}</span>
              </div>
            )}
            {doctor.qualification && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap className="w-4 h-4 text-primary/60 shrink-0" />
                <span className="text-sm font-medium truncate">{doctor.qualification}</span>
              </div>
            )}
          </div>

          <div className="pt-2">
            {isAvailable ? (
              <Button 
                onClick={() => onBook(doctor)} 
                className="w-full rounded-xl shadow-md hover:shadow-lg h-11 font-bold group/btn"
              >
                <CalendarCheck className="mr-2 w-4 h-4 transition-transform group-hover/btn:scale-110" />
                Book Appointment
              </Button>
            ) : (
              <Button variant="secondary" disabled className="w-full rounded-xl h-11 font-bold">
                Currently Unavailable
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
