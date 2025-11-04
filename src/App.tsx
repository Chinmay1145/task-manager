import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { TimeTracking } from './components/TimeTracking';
import { Templates } from './components/Templates';
import { TaskCompletion } from './components/TaskCompletion';
import { EmployeeStats } from './components/EmployeeStats';
import { ProjectManagement } from './components/ProjectManagement';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import { Profile } from './components/Profile';
import { NotFound } from './components/NotFound';
import { PrivateRoute } from './components/PrivateRoute';
import { Register } from './components/Register';
import { ForgotPassword } from './components/ForgotPassword';
import { Notifications } from './components/Notifications';
import { Calendar } from './components/Calendar';
import { Billing } from './components/Billing';
import { AuditLogs } from './components/AuditLogs';
import { Help } from './components/Help';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
    };
    // initial
    syncAuth();
    // react to storage changes from other tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'token') syncAuth();
    };
    window.addEventListener('storage', onStorage);
    // react when tab gains focus (in case token changed in same tab flow)
    const onVisibility = () => syncAuth();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          } 
        />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />
        <Route path="/forgot-password" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <ForgotPassword />} />
        
        <Route 
          path="/" 
          element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<ProjectManagement />} />
          <Route path="time-tracking" element={<TimeTracking />} />
          <Route path="templates" element={<Templates />} />
          <Route path="task-completion" element={<TaskCompletion />} />
          <Route path="employee-stats" element={<EmployeeStats />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="billing" element={<Billing />} />
          <Route path="audit-logs" element={<AuditLogs />} />
          <Route path="help" element={<Help />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;