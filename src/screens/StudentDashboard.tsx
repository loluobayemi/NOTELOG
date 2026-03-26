import { useAuth } from "@/src/lib/AuthContext";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { Plus, Calendar, Clock, ChevronRight, BookOpen, GraduationCap, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const { user } = useAuth();

  const stats = [
    { label: "Total Entries", value: "24", icon: BookOpen, color: "bg-primary" },
    { label: "Approved", value: "18", icon: ShieldCheck, color: "bg-tertiary" },
    { label: "Pending", value: "6", icon: Clock, color: "bg-secondary" },
  ];

  const recentEntries = [
    { id: "1", title: "Lab Session: Advanced Thermodynamics", date: "Oct 24, 2023", status: "approved" },
    { id: "2", title: "Seminar: Quantum Computing Basics", date: "Oct 22, 2023", status: "pending" },
    { id: "3", title: "Field Visit: Industrial Power Plant", date: "Oct 18, 2023", status: "rejected" },
    { id: "4", title: "Thesis Meeting: Chapter 1 Review", date: "Oct 15, 2023", status: "approved" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-headline text-on-surface tracking-tight">
            Hello, <span className="text-primary">{user?.name.split(" ")[0]}</span>
          </h2>
          <p className="text-on-surface-variant flex items-center gap-2 mt-1">
            <GraduationCap className="w-4 h-4" />
            B.Eng. Mechanical Engineering • Year 4
          </p>
        </div>
        <Link to="/new-entry">
          <Button className="gap-2">
            <Plus className="w-5 h-5" />
            New Log Entry
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="tonal-card p-6 flex items-center gap-4"
          >
            <div className={`p-4 rounded-2xl ${stat.color} text-white shadow-lg`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{stat.label}</p>
              <h3 className="text-3xl font-bold font-headline text-on-surface">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-headline text-on-surface">Recent Activity</h3>
          <Button variant="tertiary" size="sm">View All</Button>
        </div>

        <div className="space-y-3">
          {recentEntries.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10 hover:border-primary/30 transition-all group cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary group-hover:academic-gradient group-hover:text-white transition-all">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">{entry.title}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {entry.date}
                    </span>
                    <Badge variant={entry.status as any}>{entry.status}</Badge>
                  </div>
                </div>
              </div>
              <ChevronRight className="text-on-surface-variant opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Supervisor Card */}
      <div className="bg-primary/5 rounded-3xl p-8 border border-primary/20 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden">
          <img 
            src="https://picsum.photos/seed/supervisor/200/200" 
            alt="Supervisor" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-bold font-headline text-on-surface">Assigned Supervisor</h3>
          <p className="text-primary font-bold">Dr. Emmanuel Smith</p>
          <p className="text-sm text-on-surface-variant mt-1">Department of Mechanical Engineering, University of Lagos</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
            <Button variant="secondary" size="sm">Message</Button>
            <Button variant="secondary" size="sm">Schedule Meeting</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
