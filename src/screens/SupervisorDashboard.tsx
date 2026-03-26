import { useAuth } from "@/src/lib/AuthContext";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { CheckCircle, XCircle, Clock, BookOpen, Users, ShieldCheck, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export default function SupervisorDashboard() {
  const { user } = useAuth();

  const stats = [
    { label: "Assigned Students", value: "12", icon: Users, color: "bg-primary" },
    { label: "Pending Reviews", value: "8", icon: Clock, color: "bg-secondary" },
    { label: "Total Approved", value: "142", icon: CheckCircle, color: "bg-tertiary" },
  ];

  const pendingReviews = [
    { id: "1", student: "Lolu Obayemi", title: "Lab Session: Advanced Thermodynamics", date: "Oct 24, 2023", category: "Lab Session" },
    { id: "2", student: "Sarah Johnson", title: "Seminar: Quantum Computing Basics", date: "Oct 22, 2023", category: "Seminar" },
    { id: "3", student: "Michael Chen", title: "Field Visit: Industrial Power Plant", date: "Oct 18, 2023", category: "Field Work" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-headline text-on-surface tracking-tight">
            Welcome, <span className="text-primary">{user?.name}</span>
          </h2>
          <p className="text-on-surface-variant flex items-center gap-2 mt-1">
            <ShieldCheck className="w-4 h-4" />
            Senior Lecturer • Department of Mechanical Engineering
          </p>
        </div>
        <Button variant="secondary" className="gap-2">
          <Users className="w-5 h-5" />
          Manage Students
        </Button>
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

      {/* Pending Reviews */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-headline text-on-surface">Pending Reviews</h3>
          <Badge variant="pending">8 Items Waiting</Badge>
        </div>

        <div className="space-y-3">
          {pendingReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/10 hover:border-primary/30 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary group-hover:academic-gradient group-hover:text-white transition-all">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-lg group-hover:text-primary transition-colors">{review.title}</h4>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                    <span className="text-sm font-bold text-primary">{review.student}</span>
                    <span className="text-xs text-on-surface-variant">• {review.category}</span>
                    <span className="text-xs text-on-surface-variant">• {review.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="ghost" className="p-2 text-error hover:bg-error/10 hover:text-error">
                  <XCircle className="w-6 h-6" />
                </Button>
                <Button variant="ghost" className="p-2 text-tertiary hover:bg-tertiary/10 hover:text-tertiary">
                  <CheckCircle className="w-6 h-6" />
                </Button>
                <Button variant="secondary" size="sm" className="gap-2">
                  Review
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Department Announcements */}
      <div className="bg-surface-container-high rounded-3xl p-8 border border-outline-variant/20">
        <h3 className="text-xl font-bold font-headline text-on-surface mb-6">Department Announcements</h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-1 h-12 bg-primary rounded-full" />
            <div>
              <h4 className="font-bold text-on-surface">Logbook Submission Deadline</h4>
              <p className="text-sm text-on-surface-variant">All Semester 1 logbooks must be finalized and approved by Nov 30, 2023.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-1 h-12 bg-secondary rounded-full" />
            <div>
              <h4 className="font-bold text-on-surface">New Review Guidelines</h4>
              <p className="text-sm text-on-surface-variant">Please ensure all field visit entries include at least one photo attachment.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
