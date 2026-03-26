import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/src/lib/AuthContext";
import { LayoutDashboard, PlusCircle, User, LogOut, BookOpen, ShieldCheck } from "lucide-react";
import { cn } from "@/src/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: BookOpen, label: "Logbook", path: "/logbook" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  if (user?.role === "student") {
    navItems.splice(1, 0, { icon: PlusCircle, label: "New Entry", path: "/new-entry" });
  }

  if (user?.role === "supervisor") {
    navItems.splice(1, 0, { icon: ShieldCheck, label: "Review", path: "/review" });
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Top App Bar */}
      <header className="glass-header sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-outline-variant/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 academic-gradient rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <BookOpen className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold font-headline tracking-tight text-on-surface">
            Academic Curator
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-bold text-on-surface">{user?.name}</span>
            <span className="text-[10px] uppercase tracking-widest text-primary font-bold">{user?.role}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 pb-24 md:pb-6">
        {children}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 glass-header border-t border-outline-variant/30 px-6 py-3 flex justify-around md:hidden z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-all",
                isActive ? "text-primary scale-110" : "text-on-surface-variant opacity-60"
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
