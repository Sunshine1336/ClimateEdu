import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import AppLayout from './components/layout/AppLayout';
import PlanetaryPulse from './features/planetary-pulse/components/PlanetaryPulse';
import MythBuster from './features/myth-buster/components/MythBuster';
import EducationLab from './features/education/components/EducationLab';
import PolicySimulator from './features/policy-simulator/components/PolicySimulator';
import CommunityHub from './features/community/components/CommunityHub';
import InstallPrompt from './shared/ui/InstallPrompt';

function App() {
  return (
    <BrowserRouter>
      {/* This component sits on top of everything and waits for the install event */}
      <InstallPrompt />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Protected App Routes */}
        <Route path="/app" element={<AppLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="pulse" element={<PlanetaryPulse />} />
          <Route path="myths" element={<MythBuster />} />
          <Route path="education" element={<EducationLab />} />
          <Route path="policy" element={<PolicySimulator />} />
          <Route path="community" element={<CommunityHub />} />
        </Route>
        
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;