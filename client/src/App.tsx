import { Navigate, Route, Routes } from 'react-router-dom';
import { LayoutDashboard, FileText, Settings, Upload, LogIn } from 'lucide-react';
import LandingPage from '@/pages/LandingPage';
import DashboardPage from '@/pages/DashboardPage';
import DocumentsPage from '@/pages/DocumentsPage';
import UploadPage from '@/pages/UploadPage';
import DocumentDetailPage from '@/pages/DocumentDetailPage';
import SettingsPage from '@/pages/SettingsPage';
import PhysicalStoragePage from '@/pages/PhysicalStoragePage';

import SharedDocumentPage from '@/pages/SharedDocumentPage';
import AuthPage from '@/pages/AuthPage';
import AppShell from '@/components/layout/AppShell';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },

  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/auth', label: 'Sign in', icon: LogIn },
  { to: '/storage', label: 'Safe location', icon: Settings }
];



function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage navItems={navItems} />} />
      <Route path="/" element={<AppShell navItems={navItems} />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="documents/:id" element={<DocumentDetailPage />} />
        <Route path="upload" element={<UploadPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="storage" element={<PhysicalStoragePage />} />

        <Route path="shared/:token" element={<SharedDocumentPage />} />
        <Route path="auth" element={<AuthPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;