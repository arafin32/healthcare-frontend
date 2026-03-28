// src/pages/admin/AdminUsers.js
import React, { useState, useEffect, useCallback } from 'react';
import { getAllUsers, manageUser, deleteUser } from '../../api/admin';
import { registerUser } from '../../api/auth';
import { 
  Users, 
  Search, 
  Filter, 
  UserCheck, 
  UserX, 
  Trash2, 
  Mail, 
  Shield, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Plus,
  X,
  Lock,
  Phone,
  Calendar,
  Stethoscope,
  Briefcase
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Avatar, AvatarFallback } from '../../components/ui/Avatar';

const ROLES = ['', 'patient', 'doctor', 'admin'];

const INITIAL_FORM = {
  email: '', password: '', firstName: '', lastName: '', phoneNumber: '',
  dateOfBirth: '', gender: 'male',
  specialization: '', licenseNumber: '', department: '', qualification: '',
};

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [load, setLoad] = useState(true);
  const [err, setErr] = useState('');
  const [role, setRole] = useState('');
  const [page, setPage] = useState(1);
  const [pag, setPag] = useState(null);
  const [busy, setBusy] = useState(null);
  
  // Add user state
  const [showAdd, setShowAdd] = useState(false);
  const [addRole, setAddRole] = useState('patient');
  const [addForm, setAddForm] = useState({ ...INITIAL_FORM });
  const [adding, setAdding] = useState(false);
  const [addErr, setAddErr] = useState('');
  const [addSucc, setAddSucc] = useState('');

  const setF = (k, v) => setAddForm(p => ({ ...p, [k]: v }));

  const fetch = useCallback(async () => {
    setLoad(true);
    setErr('');
    try {
      const d = await getAllUsers({ role, page, limit: 15 });
      setUsers(d.users || []);
      setPag(d.pagination);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoad(false);
    }
  }, [role, page]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  async function toggleActive(userId, isActive) {
    if (!window.confirm(`${isActive ? 'Activate' : 'Deactivate'} this user?`)) return;
    setBusy(userId);
    try {
      await manageUser(userId, isActive);
      fetch();
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(null);
    }
  }

  async function handleDelete(userId) {
    if (!window.confirm('Permanently delete this user? This cannot be undone.')) return;
    setBusy(userId);
    try {
      await deleteUser(userId);
      fetch();
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(null);
    }
  }

  const getProfile = (u) => u.patientProfile || u.doctorProfile || u.adminProfile;

  async function handleAddUser(e) {
    e.preventDefault();
    setAdding(true);
    setAddErr('');
    setAddSucc('');
    try {
      const payload = { 
        ...addForm,
        role: addRole
      };
      await registerUser(payload);
      setAddSucc('User created successfully!');
      setTimeout(() => {
        setShowAdd(false);
        setAddForm({ ...INITIAL_FORM });
        setAddSucc('');
        fetch();
      }, 1500);
    } catch (err) {
      setAddErr(err.message || 'Failed to create user.');
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground">User Management</h1>
            <Button 
              size="sm" 
              className="rounded-xl h-9 px-4 font-bold shadow-lg shadow-primary/20"
              onClick={() => setShowAdd(true)}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Add New User
            </Button>
          </div>
          <p className="text-muted-foreground font-medium">Oversee system access and user profiles</p>
        </div>
        <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar">
          {ROLES.map(r => (
            <button
              key={r}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                role === r 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
              }`}
              onClick={() => { setRole(r); setPage(1); }}
            >
              {r === '' ? 'All Roles' : r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {err && (
        <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
          <p className="text-sm font-bold text-destructive">{err}</p>
        </div>
      )}

      <Card className="shadow-sm border-none bg-white rounded-[2rem] overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">User</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Email</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Role</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Status</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500">Last Login</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {load ? (
                  <tr>
                    <td colSpan={6} className="px-8 py-24 text-center">
                      <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto" />
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-8 py-24 text-center">
                      <div className="flex flex-col items-center justify-center text-slate-300">
                        <Users className="w-16 h-16 mb-4" />
                        <p className="text-lg font-bold text-slate-900">No users found</p>
                        <p className="text-slate-500 font-medium">Try adjusting your search filters.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  users.map(u => {
                    const p = getProfile(u);
                    const initials = p ? `${p.firstName?.[0] || ''}${p.lastName?.[0] || ''}` : u.email?.[0].toUpperCase();
                    
                    return (
                      <tr key={u.id} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-10 h-10 border-2 border-white shadow-sm transition-transform group-hover:scale-105">
                              <AvatarFallback className={`text-white font-bold text-xs ${
                                u.role === 'admin' ? 'bg-purple-500' : 
                                u.role === 'doctor' ? 'bg-primary' : 'bg-blue-500'
                              }`}>
                                {initials}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-foreground truncate">
                                {p ? `${p.firstName} ${p.lastName}` : '—'}
                              </div>
                              {u.role === 'doctor' && p?.specialization && (
                                <div className="text-[10px] font-bold text-primary uppercase tracking-wider">
                                  {p.specialization}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                            <Mail className="w-4 h-4 text-slate-300" />
                            {u.email}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            u.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                            u.role === 'doctor' ? 'bg-primary/10 text-primary' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          <div className={`flex items-center gap-2 text-xs font-bold ${
                            u.isActive ? 'text-emerald-600' : 'text-rose-500'
                          }`}>
                            <div className={`w-2 h-2 rounded-full ${u.isActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]'}`} />
                            {u.isActive ? 'Active' : 'Inactive'}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                            <Clock className="w-3.5 h-3.5 text-slate-300" />
                            {u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : 'Never'}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className={`h-9 px-3 rounded-xl font-bold transition-all ${
                                u.isActive 
                                  ? 'text-amber-600 hover:bg-amber-50 hover:text-amber-700' 
                                  : 'text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700'
                              }`}
                              onClick={() => toggleActive(u.id, !u.isActive)} 
                              disabled={busy === u.id}
                            >
                              {busy === u.id ? <Loader2 className="w-4 h-4 animate-spin" /> : (u.isActive ? <UserX className="w-4 h-4 mr-1.5" /> : <UserCheck className="w-4 h-4 mr-1.5" />)}
                              {u.isActive ? 'Deactivate' : 'Activate'}
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-9 w-9 p-0 rounded-xl text-destructive hover:bg-destructive/10"
                              onClick={() => handleDelete(u.id)} 
                              disabled={busy === u.id}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {pag && pag.totalPages > 1 && (
        <div className="flex items-center justify-center gap-6 py-4 animate-in fade-in duration-700">
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-xl border-2 font-bold px-4"
            onClick={() => setPage(p => p - 1)} 
            disabled={page === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-1.5" /> Prev
          </Button>
          <div className="text-sm font-bold text-slate-500">
            Page <span className="text-foreground">{page}</span> of <span className="text-foreground">{pag.totalPages}</span>
            <span className="mx-2 text-slate-300">•</span>
            <span className="text-primary">{pag.total}</span> total users
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-xl border-2 font-bold px-4"
            onClick={() => setPage(p => p + 1)} 
            disabled={page === pag.totalPages}
          >
            Next <ChevronRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      )}

      {/* Add User Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowAdd(false)}>
          <div className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="bg-primary/5 p-8 border-b border-primary/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                  <Plus className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-foreground tracking-tight">Add New User</h2>
                  <p className="text-sm font-bold text-primary">Create a new {addRole} account</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white" onClick={() => setShowAdd(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>

            <div className="p-8 overflow-y-auto no-scrollbar">
              <form onSubmit={handleAddUser} className="space-y-8">
                {/* Role Selection */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Select Role</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'patient', label: 'Patient', icon: <Users className="w-4 h-4" /> },
                      { id: 'doctor', label: 'Doctor', icon: <Stethoscope className="w-4 h-4" /> },
                      { id: 'admin', label: 'Admin', icon: <Shield className="w-4 h-4" /> }
                    ].map(r => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setAddRole(r.id)}
                        className={`flex items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all font-bold text-sm ${
                          addRole === r.id 
                            ? 'bg-primary/5 border-primary text-primary shadow-sm' 
                            : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200'
                        }`}
                      >
                        {r.icon}
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Common Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                      <input
                        type="email"
                        required
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.email}
                        onChange={e => setF('email', e.target.value)}
                        placeholder="user@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.password}
                        onChange={e => setF('password', e.target.value)}
                        placeholder="••••••••"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                    <input
                      required
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={addForm.firstName}
                      onChange={e => setF('firstName', e.target.value)}
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                    <input
                      required
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                      value={addForm.lastName}
                      onChange={e => setF('lastName', e.target.value)}
                      placeholder="Doe"
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary transition-colors" />
                      <input
                        required
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.phoneNumber}
                        onChange={e => setF('phoneNumber', e.target.value)}
                        placeholder="+880 1XXXXXXXXX"
                      />
                    </div>
                  </div>
                </div>

                {/* Role Specific Fields */}
                {addRole === 'patient' && (
                  <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-300">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Birth Date</label>
                      <input
                        type="date"
                        required
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.dateOfBirth}
                        onChange={e => setF('dateOfBirth', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                      <select
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.gender}
                        onChange={e => setF('gender', e.target.value)}
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                )}

                {addRole === 'doctor' && (
                  <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-300">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Specialization</label>
                      <input
                        required
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.specialization}
                        onChange={e => setF('specialization', e.target.value)}
                        placeholder="e.g. Cardiology"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">License Number</label>
                      <input
                        required
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.licenseNumber}
                        onChange={e => setF('licenseNumber', e.target.value)}
                        placeholder="BMDC-XXXXX"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Department</label>
                      <input
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.department}
                        onChange={e => setF('department', e.target.value)}
                        placeholder="e.g. Surgery"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Qualification</label>
                      <input
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none"
                        value={addForm.qualification}
                        onChange={e => setF('qualification', e.target.value)}
                        placeholder="e.g. MBBS, MD"
                      />
                    </div>
                  </div>
                )}

                {addErr && (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-2xl flex items-center gap-3 text-destructive animate-in shake duration-300">
                    <AlertCircle className="w-4 h-4" />
                    <p className="text-xs font-bold">{addErr}</p>
                  </div>
                )}

                {addSucc && (
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-600 animate-in fade-in duration-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <p className="text-xs font-bold">{addSucc}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-4 shrink-0">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 h-12 rounded-2xl font-bold border-2"
                    onClick={() => setShowAdd(false)}
                    disabled={adding}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-[2] h-12 rounded-2xl font-bold shadow-lg shadow-primary/20"
                    disabled={adding}
                  >
                    {adding ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Creating...</span>
                      </div>
                    ) : (
                      'Create User'
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
