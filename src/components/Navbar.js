// src/components/Navbar.js
import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LogOut, 
  Menu, 
  X, 
  User, 
  ChevronDown,
  LayoutDashboard,
  Users,
  Calendar,
  ClipboardList,
  Activity,
  Settings,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import { Button } from './ui/Button';
import { 
  Avatar, 
  AvatarFallback, 
  AvatarImage 
} from './ui/Avatar';

import { NAV_ITEMS } from '../config/navItems';

// Map labels to icons for better visual cues
const ICON_MAP = {
  'Dashboard': <LayoutDashboard className="w-4 h-4" />,
  'Doctors': <Stethoscope className="w-4 h-4" />,
  'Appointments': <Calendar className="w-4 h-4" />,
  'Prescriptions': <ClipboardList className="w-4 h-4" />,
  'Profile': <User className="w-4 h-4" />,
  'Users': <Users className="w-4 h-4" />,
  'Analytics': <Activity className="w-4 h-4" />,
  'Health Metrics': <Activity className="w-4 h-4" />,
  'Lab Results': <ClipboardList className="w-4 h-4" />,
  'Medications': <ClipboardList className="w-4 h-4" />,
  'Medical Images': <ShieldCheck className="w-4 h-4" />,
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = NAV_ITEMS[user?.role] || [];
  const fullName = user?.profile
    ? `${user.profile.firstName} ${user.profile.lastName}`
    : user?.email;

  const initials = fullName
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase() || 'U';

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  function onLinkClick() {
    if (mobileOpen) setMobileOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-bottom bg-white/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto h-full px-4 flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
            <img
              className="h-6 w-6"
              src={process.env.PUBLIC_URL + '/coraline.svg'}
              alt="HealthCare+"
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground hidden sm:block">
            HealthCare<span className="text-primary">+</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {items.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onLinkClick}
              className={({ isActive }) => `
                flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                ${isActive 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}
              `}
            >
              {ICON_MAP[item.label]}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Right: User Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end mr-2">
            <span className="text-sm font-semibold text-foreground leading-none">{fullName}</span>
            <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLogout}
              className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Button>

            {/* Mobile Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-border shadow-lg animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col p-4 gap-2">
            {items.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onLinkClick}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all
                  ${isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}
                `}
              >
                {ICON_MAP[item.label]}
                <span>{item.label}</span>
              </NavLink>
            ))}
            <div className="mt-4 pt-4 border-t border-border">
              <Button 
                variant="destructive" 
                className="w-full justify-start gap-3 rounded-xl"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
