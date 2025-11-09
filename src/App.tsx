import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import ProtectedRoute from './components/ProtectedRoute';
import Welcome from './Pages/Welcome';
import Login from './Pages/Login';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MainContent from './components/MainContent';

function DashboardLayout() {
  const [activeMenu, setActiveMenu] = useState('home');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [userName] = useState('Usuario');

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar
        onMenuClick={setActiveMenu}
        activeMenu={activeMenu}
        isExpanded={isSidebarExpanded}
        onToggleExpand={setIsSidebarExpanded}
      />

      <Header
        activeMenu={activeMenu}
        userName={userName}
        isSidebarExpanded={isSidebarExpanded}
      />

      <MainContent activeMenu={activeMenu} isSidebarExpanded={isSidebarExpanded} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
