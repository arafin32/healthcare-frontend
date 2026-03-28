// src/pages/patient/PatientDashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPatientDashboard } from '../../api/patients';
import { getMyAppointments } from '../../api/appointments';
import StatCard from '../../components/StatCard';
import { 
  Calendar, 
  Pill, 
  FlaskConical, 
  Activity, 
  Plus, 
  ChevronRight, 
  Search, 
  ClipboardList, 
  Clock, 
  Image as ImageIcon,
  User,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

function fmtDate(d) { 
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); 
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning'; 
  if (h < 17) return 'afternoon'; 
  return 'evening';
}

export default function PatientDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [apts, setApts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const firstName = user?.profile ? user.profile.firstName : 'Patient';

  useEffect(() => {
    Promise.all([
      getPatientDashboard().catch(() => null),
      getMyAppointments({ limit: 5 }).catch(() => ({ appointments: [] })),
    ]).then(([dash, aptData]) => {
      setData(dash);
      setApts(aptData?.appointments || []);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  const upcoming = apts.filter(a => ['pending', 'confirmed'].includes(a.status));
  const active_rx = data?.activePrescriptions || [];

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-primary/5 p-8 rounded-[2rem] border border-primary/10">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            Good {getGreeting()}, <span className="text-primary">{firstName}!</span> 👋
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            Here's what's happening with your health today.
          </p>
        </div>
        <Link to="/patient/doctors">
          <Button size="lg" className="rounded-2xl px-8 shadow-lg hover:shadow-xl transition-all h-14 text-lg font-bold group">
            <Plus className="mr-2 w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            Book Appointment
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Calendar className="w-6 h-6" />} 
          label="Upcoming" 
          value={upcoming.length} 
          className="border-blue-100"
        />
        <StatCard 
          icon={<Pill className="w-6 h-6" />} 
          label="Active Rx" 
          value={active_rx.length} 
          className="border-teal-100"
        />
        <StatCard 
          icon={<FlaskConical className="w-6 h-6" />} 
          label="Lab Results" 
          value="—" 
          sub="Track tests"
          className="border-green-100"
        />
        <StatCard 
          icon={<Activity className="w-6 h-6" />} 
          label="Health Score" 
          value="Good" 
          sub="Recent data"
          className="border-amber-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Upcoming appointments */}
        <div className="lg:col-span-8 space-y-8">
          <Card className="shadow-sm border-none bg-white rounded-[2rem]">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-muted/50 px-8 pt-8">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Appointments
              </CardTitle>
              <Link to="/patient/appointments">
                <Button variant="ghost" size="sm" className="text-primary font-bold hover:bg-primary/5 rounded-full">
                  View All <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {upcoming.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center">
                    <Calendar className="w-10 h-10 text-muted-foreground/50" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">No upcoming appointments</p>
                    <p className="text-muted-foreground mt-1">
                      Ready for a checkup? <Link to="/patient/doctors" className="text-primary font-bold hover:underline">Find a doctor</Link>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-muted/30">
                  {upcoming.map(apt => (
                    <div key={apt.id} className="group p-8 flex items-center gap-6 hover:bg-muted/10 transition-colors">
                      <div className="w-16 h-16 rounded-2xl bg-primary/5 flex flex-col items-center justify-center text-primary border border-primary/10">
                        <span className="text-xl font-bold leading-none">{new Date(apt.appointmentDate).getDate()}</span>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest">{new Date(apt.appointmentDate).toLocaleDateString('en-US', { month: 'short' })}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-lg text-foreground truncate group-hover:text-primary transition-colors">
                          Dr. {apt.doctor?.firstName} {apt.doctor?.lastName}
                        </h4>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
                          <span className="truncate">{apt.doctor?.specialization}</span>
                          <span className="text-muted-foreground/30">•</span>
                          <span className="flex items-center gap-1 shrink-0"><Clock className="w-3 h-3" /> {apt.appointmentTime}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {apt.status}
                        </span>
                        <Button variant="outline" size="sm" className="rounded-full h-8 text-xs font-bold border-muted/50">Manage</Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Active Prescriptions */}
          <Card className="shadow-sm border-none bg-white rounded-[2rem]">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-muted/50 px-8 pt-8">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Pill className="w-5 h-5 text-primary" />
                Active Prescriptions
              </CardTitle>
              <Link to="/patient/prescriptions">
                <Button variant="ghost" size="sm" className="text-primary font-bold hover:bg-primary/5 rounded-full">
                  View All <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {active_rx.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center">
                    <Pill className="w-10 h-10 text-muted-foreground/50" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">No active prescriptions</p>
                    <p className="text-muted-foreground mt-1">Your medications will appear here.</p>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-muted/30">
                  {active_rx.map(rx => (
                    <div key={rx.id} className="p-8 flex items-center gap-6 hover:bg-muted/10 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 border border-teal-100">
                        <Pill className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-lg text-foreground truncate">{rx.diagnosis}</h4>
                        <p className="text-muted-foreground text-sm font-medium">
                          Dr. {rx.doctor?.firstName} {rx.doctor?.lastName} <span className="text-muted-foreground/30 mx-1">•</span> {fmtDate(rx.prescriptionDate)}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-[10px] font-bold uppercase tracking-wider">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar: Quick Actions */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="shadow-lg border-none bg-slate-900 text-white rounded-[2rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <CardHeader className="px-8 pt-8">
              <CardTitle className="text-xl font-bold flex items-center gap-2 text-white">
                <Activity className="w-5 h-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>

            <CardContent className="px-6 pb-8">
              <div className="space-y-3">
                {[
                  { to: '/patient/doctors', icon: <Search className="w-5 h-5" />, label: 'Find a Doctor', desc: 'Search by specialty', color: 'bg-primary/20 text-primary' },
                  { to: '/patient/health-metrics', icon: <Activity className="w-5 h-5" />, label: 'Log Health', desc: 'BP, BMI, Heart Rate', color: 'bg-teal-500/20 text-teal-400' },
                  { to: '/patient/lab-results', icon: <FlaskConical className="w-5 h-5" />, label: 'Lab Results', desc: 'Test reports', color: 'bg-amber-500/20 text-amber-400' },
                  { to: '/patient/medications', icon: <Clock className="w-5 h-5" />, label: 'Reminders', desc: 'Set schedule', color: 'bg-blue-500/20 text-blue-400' },
                  { to: '/patient/medical-images', icon: <ImageIcon className="w-5 h-5" />, label: 'Images', desc: 'X-rays & scans', color: 'bg-purple-500/20 text-purple-400' },
                ].map((l, i) => (
                  <Link key={i} to={l.to} className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all">
                    <div className={`${l.color} w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                      {l.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold group-hover:text-primary transition-colors">{l.label}</div>
                      <div className="text-[10px] text-slate-400 font-medium truncate">{l.desc}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Profile Card */}
          <Card className="shadow-sm border-none bg-white rounded-[2rem]">
            <CardContent className="p-8 text-center space-y-4">
              <Avatar className="w-24 h-24 mx-auto border-4 border-primary/10">
                <AvatarFallback className="text-3xl font-bold bg-primary/5 text-primary">
                  {firstName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-bold">{firstName} {user?.profile?.lastName || ''}</h3>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">{user?.role}</p>
              </div>
              <Link to="/patient/profile" className="block">
                <Button variant="outline" className="w-full rounded-xl border-muted-foreground/20 hover:bg-primary/5 hover:text-primary transition-colors font-bold">
                  Edit Profile
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
