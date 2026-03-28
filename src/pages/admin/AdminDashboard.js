// src/pages/admin/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { getAnalytics } from '../../api/admin';
import StatCard from '../../components/StatCard';
import { 
  Users, 
  Stethoscope, 
  Calendar, 
  Pill, 
  Activity, 
  UserPlus,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  PieChart as PieIcon
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

const STATUS_COLORS = { 
  pending: '#F59E0B', 
  confirmed: '#0EA5E9', 
  completed: '#10B981', 
  cancelled: '#F43F5E' 
};

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [load, setLoad] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => { 
    getAnalytics()
      .then(setData)
      .catch(e => setErr(e.message))
      .finally(() => setLoad(false)); 
  }, []);

  if (load) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (err) {
    return (
      <div className="container mx-auto p-6">
        <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl text-destructive font-bold text-center">
          {err}
        </div>
      </div>
    );
  }

  const totals = data?.totals || {};
  const aptStats = (data?.appointmentStats || []).map(s => ({ 
    name: s.status, 
    value: parseInt(s.count), 
    color: STATUS_COLORS[s.status] || '#ccc' 
  }));
  
  const regData = [
    { name: 'Patients', new: data?.recentRegistrations?.patients || 0, total: totals.patients || 0 },
    { name: 'Doctors', new: data?.recentRegistrations?.doctors || 0, total: totals.doctors || 0 },
  ];

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Admin Overview</h1>
          <p className="text-muted-foreground font-medium">System-wide analytics and operational performance</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 font-bold text-sm">
          <ShieldCheck className="w-4 h-4" />
          System Online
        </div>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users className="w-6 h-6" />} label="Total Patients" value={totals.patients || 0} className="border-primary/10" />
        <StatCard icon={<Stethoscope className="w-6 h-6" />} label="Total Doctors" value={totals.doctors || 0} className="border-blue-100" />
        <StatCard icon={<Calendar className="w-6 h-6" />} label="Total Appointments" value={totals.appointments || 0} className="border-amber-100" />
        <StatCard icon={<Pill className="w-6 h-6" />} label="Prescriptions" value={totals.prescriptions || 0} className="border-emerald-100" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Activity className="w-6 h-6" />} label="Active Users" value={totals.activeUsers || 0} className="border-purple-100" />
        <StatCard icon={<UserPlus className="w-6 h-6" />} label="New Patients (30d)" value={data?.recentRegistrations?.patients || 0} sub="Recent" className="border-teal-100" />
        <StatCard icon={<UserPlus className="w-6 h-6" />} label="New Doctors (30d)" value={data?.recentRegistrations?.doctors || 0} sub="Recent" className="border-sky-100" />
        <StatCard icon={<TrendingUp className="w-6 h-6" />} label="Growth Rate" value="+12%" sub="Global" className="border-indigo-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Appointments by status */}
        <Card className="shadow-sm border-none bg-white rounded-[2rem]">
          <CardHeader className="px-8 pt-8">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-primary" />
              Appointment Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            {aptStats.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <BarChart3 className="w-12 h-12 text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground font-medium">No appointment data available</p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="w-full h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={aptStats} 
                        cx="50%" 
                        cy="50%" 
                        innerRadius={60} 
                        outerRadius={90} 
                        paddingAngle={5} 
                        dataKey="value"
                        stroke="none"
                      >
                        {aptStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          borderRadius: '1rem', 
                          border: 'none', 
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-col gap-3 min-w-[140px]">
                  {aptStats.map(s => (
                    <div key={s.name} className="flex items-center justify-between gap-4 p-2 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                        <span className="text-xs font-bold text-slate-600 capitalize">{s.name}</span>
                      </div>
                      <span className="text-xs font-extrabold text-foreground">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Registration trends */}
        <Card className="shadow-sm border-none bg-white rounded-[2rem]">
          <CardHeader className="px-8 pt-8">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              User Registration Trends
            </CardTitle>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            <div className="w-full h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regData} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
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
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ 
                      borderRadius: '1rem', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                      fontSize: '12px'
                    }} 
                  />
                  <Legend 
                    verticalAlign="top" 
                    align="right" 
                    iconType="circle"
                    wrapperStyle={{ paddingBottom: '20px', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="new" name="New (30d)" fill="var(--primary)" radius={[6, 6, 0, 0]} barSize={40} />
                  <Bar dataKey="total" name="Total" fill="#e2e8f0" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
