import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, Role } from "@/src/lib/AuthContext";
import { Button } from "@/src/components/ui/Button";
import { BookOpen, GraduationCap, ShieldCheck, UserCog } from "lucide-react";
import { motion } from "motion/react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>("student");

  const handleLogin = () => {
    login(selectedRole);
    navigate("/");
  };

  const roles: { id: Role; label: string; icon: any; desc: string }[] = [
    { id: "student", label: "Student", icon: GraduationCap, desc: "Log your academic progress and manage your logbook." },
    { id: "supervisor", label: "Supervisor", icon: ShieldCheck, desc: "Review and approve student logbook entries." },
    { id: "admin", label: "Administrator", icon: UserCog, desc: "Manage users, departments, and system settings." },
  ];

  return (
    <div className="min-h-screen academic-gradient flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-surface rounded-3xl shadow-2xl p-8 border border-outline-variant/20"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 academic-gradient rounded-2xl flex items-center justify-center shadow-xl mb-4">
            <BookOpen className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold font-headline text-on-surface tracking-tight">Welcome Back</h1>
          <p className="text-on-surface-variant text-center mt-2">Select your role to continue your academic journey</p>
        </div>

        <div className="space-y-4 mb-8">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 text-left ${
                selectedRole === role.id 
                ? "border-primary bg-primary/5 shadow-md" 
                : "border-outline-variant/30 hover:border-primary/50"
              }`}
            >
              <div className={`p-3 rounded-xl ${selectedRole === role.id ? "bg-primary text-white" : "bg-surface-container-high text-on-surface-variant"}`}>
                <role.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-on-surface">{role.label}</h3>
                <p className="text-xs text-on-surface-variant leading-tight">{role.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@university.edu"
              className="input-field"
              defaultValue="loluobayemi@gmail.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="input-field"
            />
          </div>
        </div>

        <Button onClick={handleLogin} className="w-full mt-8" size="lg">
          Sign In
        </Button>

        <p className="text-center mt-6 text-sm text-on-surface-variant">
          Don't have an account? <button className="text-primary font-bold hover:underline">Register here</button>
        </p>
      </motion.div>
    </div>
  );
}
