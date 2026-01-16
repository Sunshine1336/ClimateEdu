import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* 1. Desktop Sidebar (Left) */}
      <Sidebar />

      {/* 2. Main Content Area */}
      {/* md:ml-64 -> On desktop, push content right to make room for sidebar */}
      {/* pb-20 -> On mobile, add padding at bottom so content isn't behind the nav bar */}
      <main className="md:ml-64 min-h-screen p-4 md:p-8 pb-24 md:pb-8 transition-all duration-300">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* 3. Mobile Navigation (Bottom) */}
      <MobileNav />
      
    </div>
  );
};

export default AppLayout;