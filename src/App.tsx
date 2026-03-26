import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/src/lib/AuthContext";
import { Layout } from "@/src/components/Layout";
import Login from "@/src/screens/Login";
import StudentDashboard from "@/src/screens/StudentDashboard";
import SupervisorDashboard from "@/src/screens/SupervisorDashboard";
import NewLogEntry from "@/src/screens/NewLogEntry";

function AppRoutes() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={
          user.role === "student" ? <StudentDashboard /> : 
          user.role === "supervisor" ? <SupervisorDashboard /> :
          <div className="p-8 text-center"><h2 className="text-2xl font-bold">Admin Dashboard Coming Soon</h2></div>
        } />
        <Route path="/new-entry" element={<NewLogEntry />} />
        <Route path="/logbook" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Logbook History Coming Soon</h2></div>} />
        <Route path="/profile" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">User Profile Coming Soon</h2></div>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
