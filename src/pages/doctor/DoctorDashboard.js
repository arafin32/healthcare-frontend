// src/pages/doctor/DoctorDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getDoctorDashboard } from '../../api/doctors';
import StatCard from '../../components/StatCard';
import { 
  Calendar, 
  Clock, 
  Users, 
  Pill, 
  ChevronRight, 
  ArrowUpRight,
  CheckCircle2,
  Timer,
  Activity,
  User
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

const fmtDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const name = user?.profile?.firstName || 'Doctor';

  useEffect(() => { 
    getDoctorDashboard()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false)); 
  }, []);

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  const todayApts = data?.todayAppointments || [];
  const upcomingApts = data?.upcomingAppointments || [];
  const recentPats = data?.recentPatients || [];

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900 p-8 rounded-[2rem] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            Good morning, <span className="text-primary text-white">Dr. {name}!</span> 👋
          </h1>
          <p className="text-slate-400 font-medium text-lg">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <Link to="/doctor/appointments" className="relative z-10">
          <Button size="lg" className="rounded-2xl px-8 shadow-xl hover:shadow-primary/20 transition-all h-14 text-lg font-bold group">
            <Calendar className="mr-2 w-5 h-5 transition-transform group-hover:scale-110" />
            My Schedule
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Timer className="w-6 h-6" />} 
          label="Today's Appointments" 
          value={todayApts.length} 
          className="border-primary/10"
        />
        <StatCard 
          icon={<Calendar className="w-6 h-6" />} 
          label="Upcoming" 
          value={upcomingApts.length} 
          className="border-blue-100"
        />
        <StatCard 
          icon={<Users className="w-6 h-6" />} 
          label="Recent Patients" 
          value={recentPats.length} 
          className="border-emerald-100"
        />
        <StatCard 
          icon={<Pill className="w-6 h-6" />} 
          label="Prescriptions" 
          value="—" 
          sub="Activity"
          className="border-amber-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's appointments */}
        <Card className="shadow-sm border-none bg-white rounded-[2rem]">
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-muted/50 px-8 pt-8">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Today's Schedule
            </CardTitle>
            <Link to="/doctor/appointments">
              <Button variant="ghost" size="sm" className="text-primary font-bold hover:bg-primary/5 rounded-full">
                View All <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {todayApts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center">
                  <Calendar className="w-10 h-10 text-muted-foreground/50" />
                </div>
                <p className="text-lg font-bold text-foreground">No appointments today</p>
              </div>
            ) : (
              <div className="divide-y divide-muted/30">
                {todayApts.map(apt => (
                  <div key={apt.id} className="group p-6 flex items-center gap-4 hover:bg-muted/10 transition-colors">
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 ${apt.status === 'confirmed' ? 'bg-primary shadow-[0_0_8px_rgba(13,148,136,0.4)]' : 'bg-amber-400'}`} />
                    <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                      <AvatarFallback className="bg-primary/5 text-primary text-xs font-bold">
                        {apt.patient?.firstName?.[0]}{apt.patient?.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                        {apt.patient?.firstName} {apt.patient?.lastName}
                        <span className="ml-2 text-[10px] text-muted-foreground font-medium uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-full">ID: #{apt.patientId}</span>
                      </div>
                      <div className="text-xs text-muted-foreground font-medium flex items-center gap-2">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.appointmentTime}</span>
                        <span className="text-muted-foreground/30">•</span>
                        <span className="truncate">{apt.reason}</span>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      apt.status === 'confirmed' ? 'bg-primary/10 text-primary' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming appointments */}
        <Card className="shadow-sm border-none bg-white rounded-[2rem]">
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-muted/50 px-8 pt-8">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              Upcoming Visits
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {upcomingApts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center">
                  <Timer className="w-10 h-10 text-muted-foreground/50" />
                </div>
                <p className="text-lg font-bold text-foreground">No upcoming appointments</p>
              </div>
            ) : (
              <div className="divide-y divide-muted/30">
                {upcomingApts.map(apt => (
                  <div key={apt.id} className="group p-6 flex items-center gap-4 hover:bg-muted/10 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex flex-col items-center justify-center flex-shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <span className="text-sm font-bold leading-none">{new Date(apt.appointmentDate).getDate()}</span>
                      <span className="text-[8px] font-extrabold uppercase">{new Date(apt.appointmentDate).toLocaleDateString('en-US', { month: 'short' })}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-foreground group-hover:text-primary transition-colors truncate">
                        {apt.patient?.firstName} {apt.patient?.lastName}
                        <span className="ml-2 text-[10px] text-muted-foreground font-medium uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-full">ID: #{apt.patientId}</span>
                      </div>
                      <div className="text-xs text-muted-foreground font-medium flex items-center gap-2">
                        <span className="flex items-center gap-1 font-bold text-blue-600">{apt.appointmentTime}</span>
                        <span className="text-muted-foreground/30">•</span>
                        <span className="truncate">{apt.reason}</span>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      apt.status === 'confirmed' ? 'bg-primary/10 text-primary' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients Section */}
      <Card className="shadow-sm border-none bg-white rounded-[2rem]">
        <CardHeader className="px-8 pt-8">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-500" />
            Recent Patients
          </CardTitle>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentPats.map((pat, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-md hover:border-emerald-100 transition-all">
                <Avatar className="w-12 h-12 border-2 border-white shadow-sm group-hover:scale-105 transition-transform">
                  <AvatarFallback className="bg-emerald-50 text-emerald-600 font-bold">
                    {(pat.firstName || pat.patient?.firstName)?.[0]}{(pat.lastName || pat.patient?.lastName)?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-foreground truncate">
                    {pat.firstName || pat.patient?.firstName} {pat.lastName || pat.patient?.lastName}
                  </div>
                  <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Patient ID: #{pat.id || pat.patientId}</div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 text-muted-foreground hover:text-emerald-600 hover:bg-emerald-50">
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
            {recentPats.length === 0 && (
              <div className="col-span-full py-8 text-center text-muted-foreground text-sm font-medium">
                No patient history yet.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
