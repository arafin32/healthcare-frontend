// src/pages/HomePage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import { 
  Users, 
  Stethoscope, 
  Activity, 
  FileText, 
  Calendar, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  ChevronRight,
  Heart,
  Search,
  CheckCircle2,
  User
} from "lucide-react";

export default function HomePage() {
  const { user } = useAuth();

  const services = [
    { 
      title: "Executive Health", 
      description: "Comprehensive health checkups tailored for busy professionals.",
      icon: <Activity className="w-8 h-8 text-primary" />,
      color: "bg-blue-50"
    },
    { 
      title: "Home Collection", 
      description: "Get your lab tests done from the comfort of your home.",
      icon: <Users className="w-8 h-8 text-accent" />,
      color: "bg-teal-50"
    },
    { 
      title: "Doctor Consultation", 
      description: "Book appointments with top specialists in various fields.",
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      color: "bg-blue-50"
    },
    { 
      title: "Digital Prescriptions", 
      description: "Access your medical history and prescriptions anytime.",
      icon: <FileText className="w-8 h-8 text-accent" />,
      color: "bg-teal-50"
    },
  ];

  const doctors = [
    { name: "Dr. Sajib Chowdhury", dept: "Medicine", img: "SC" },
    { name: "Prof. Ghulam Kawser", dept: "Neuromedicine", img: "GK" },
    { name: "Dr. Panchanan Acharjee", dept: "Psychiatry", img: "PA" },
    { name: "Dr. Md. Nasim Uddin", dept: "Cardiology", img: "NU" },
  ];

  const stats = [
    { label: "Active Doctors", value: "150+", icon: <Stethoscope className="w-5 h-5" /> },
    { label: "Satisfied Patients", value: "10k+", icon: <Users className="w-5 h-5" /> },
    { label: "Success Rate", value: "99%", icon: <Activity className="w-5 h-5" /> },
    { label: "Years Experience", value: "12+", icon: <ShieldCheck className="w-5 h-5" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-xl transition-transform group-hover:scale-110">
              <img
                className="h-6 w-6 brightness-0 invert"
                src={process.env.PUBLIC_URL + '/coraline.svg'}
                alt="HealthCare+"
              />
            </div>
            <span className="text-2xl font-bold tracking-tight text-foreground">
              HealthCare<span className="text-primary">+</span>
            </span>
          </Link>
          <div className="flex gap-4 items-center">
            {user ? (
              <Link to={`/${user.role}/dashboard`}>
                <Button className="rounded-full px-6 group">
                  Dashboard
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden sm:block">
                  <Button variant="ghost" className="rounded-full">Sign In</Button>
                </Link>
                <Link to="/register">
                  <Button className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-24">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl -z-10" />
          
          <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-2">
                <Heart className="w-4 h-4 fill-primary" />
                <span>Your Health, Our Priority</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Better Healthcare <br />
                <span className="text-primary">Starts Right Here</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Book appointments, consult with top specialists, and manage your health records—all from a single, secure platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/register">
                  <Button size="lg" className="rounded-full px-10 text-lg shadow-lg group">
                    Find a Doctor
                    <Search className="ml-2 w-5 h-5 transition-transform group-hover:scale-110" />
                  </Button>
                </Link>
                <div className="flex items-center gap-4 px-4">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <Avatar key={i} className="border-2 border-white w-10 h-10 shadow-sm">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          <User className="w-5 h-5" />
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <div className="text-sm text-left">
                    <div className="font-bold text-foreground">2,000+</div>
                    <div className="text-muted-foreground">Happy Patients</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <div className="relative z-10 bg-white p-4 rounded-[2.5rem] shadow-2xl border border-white/50">
                <div className="bg-slate-50 rounded-[2rem] p-8 aspect-[4/3] flex items-center justify-center relative overflow-hidden group">
                  <Stethoscope className="w-32 h-32 text-primary/20 transition-transform group-hover:scale-110 duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
                  
                  {/* Floating Elements */}
                  <div className="absolute top-8 left-8 p-4 bg-white rounded-2xl shadow-lg border border-border animate-bounce-slow">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div className="absolute bottom-12 right-12 p-4 bg-white rounded-2xl shadow-lg border border-border animate-float">
                    <Activity className="w-6 h-6 text-accent" />
                  </div>
                </div>
              </div>
              {/* Decorative rings */}
              <div className="absolute -inset-4 border border-primary/10 rounded-[3rem] -z-10 animate-pulse" />
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-12 border-y border-border bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center space-y-2 group">
                  <div className="inline-flex p-2 rounded-lg bg-background text-primary shadow-sm mb-2 group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                  <div className="text-3xl font-bold text-foreground tracking-tight">{s.value}</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 relative">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Specialized Services</h2>
              <h3 className="text-4xl font-extrabold text-foreground">A Complete Range of Healthcare</h3>
              <p className="text-lg text-muted-foreground">
                We provide holistic healthcare solutions tailored to your individual needs, ensuring the best possible outcomes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((s) => (
                <Card key={s.title} className="group hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <CardHeader>
                    <div className={`${s.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-6`}>
                      {s.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{s.title}</CardTitle>
                    <CardDescription className="text-base mt-2">{s.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="link" className="p-0 h-auto group-hover:translate-x-1 transition-transform">
                      Learn more <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* DOCTORS SECTION */}
        <section className="py-24 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-4 text-center md:text-left">
                <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Our Specialists</h2>
                <h3 className="text-4xl font-extrabold text-foreground">Meet Our Expert Doctors</h3>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Highly qualified professionals dedicated to providing exceptional care and medical expertise.
                </p>
              </div>
              <Link to="/register">
                <Button variant="outline" className="rounded-full px-8">View All Doctors</Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {doctors.map((d) => (
                <Card key={d.name} className="overflow-hidden group border-none shadow-md hover:shadow-2xl transition-all">
                  <div className="bg-primary/5 aspect-square flex items-center justify-center relative overflow-hidden">
                    <Avatar className="w-32 h-32 text-3xl shadow-xl border-4 border-white transition-transform group-hover:scale-110 duration-500">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">{d.img}</AvatarFallback>
                    </Avatar>
                    <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                      <Button className="w-full rounded-lg shadow-lg">Book Appointment</Button>
                    </div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold text-foreground mb-1">{d.name}</h3>
                    <p className="text-primary font-medium text-sm">{d.dept}</p>
                    <div className="flex items-center justify-center gap-1 mt-3">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="w-3 h-3 rounded-full bg-accent opacity-20" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-24 relative overflow-hidden bg-white">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl -z-10" />
          
          <div className="container mx-auto px-6 text-center space-y-8 relative z-10">
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto text-slate-900">
              Ready to Experience the <br />
              <span className="text-primary">Future of Healthcare?</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Join thousands of patients who trust our platform for their healthcare needs. Simple, secure, and reliable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/register">
                <Button size="lg" className="rounded-full px-10 text-lg shadow-xl h-14 font-extrabold group">
                  Create Free Account
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="rounded-full px-10 text-lg h-14 border-2 font-bold hover:bg-slate-80 transition-all">
                  Sign In to Portal
                </Button>
              </Link>
            </div>
            
            <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-slate-500">
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold">No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-3 justify-center sm:justify-center">
                <div className="p-1 rounded-full bg-blue-100 text-blue-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-3 justify-center sm:justify-end">
                <div className="p-1 rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold">24/7 Priority Support</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-primary p-1.5 rounded-lg">
                  <img className="h-6 w-6 brightness-0 invert" src={process.env.PUBLIC_URL + '/coraline.svg'} alt="HealthCare+" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white">HealthCare+</span>
              </Link>
              <p className="text-sm leading-relaxed max-w-xs">
                A leading digital healthcare platform dedicated to providing accessible, high-quality medical services to everyone, everywhere.
              </p>
              <div className="flex gap-4">
                {[Users, Activity, Stethoscope, FileText].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Services</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Telemedicine</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Lab Reports</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pharmacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Health Packages</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Our Doctors</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Contact</h4>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Activity className="w-5 h-5 text-primary shrink-0" />
                  <p>Chattogram, Bangladesh</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0" />
                  <p>Support available 24/7</p>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                  <p>support@healthcareplus.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest">
            <p>&copy; 2026 HealthCare Platform. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
