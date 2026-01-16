import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Globe, 
  Brain, 
  FlaskConical, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Sun
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('sunshineUser');
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
    { icon: Globe, label: 'Pulse', path: '/app/pulse' }, 
    { icon: Brain, label: 'Myths', path: '/app/myths' }, 
    { icon: FlaskConical, label: 'Education', path: '/app/education' }, 
    { icon: BarChart3, label: 'Policy', path: '/app/policy' }, 
    { icon: Users, label: 'Community', path: '/app/community' }, 
  ];

  return (
    // "hidden md:flex" -> Hidden on mobile, Visible on Desktop
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-ocean-900 text-white flex-col z-50 shadow-2xl">
      
      {/* Logo Area */}
      <div className="h-20 flex items-center gap-3 px-6 border-b border-ocean-800 bg-ocean-900/50">
        <div className="bg-sunshine-500 p-1.5 rounded-lg">
          <Sun className="text-white w-5 h-5 fill-white" />
        </div>
        <span className="font-bold text-lg tracking-tight">SUNSHINE</span>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group font-medium
              ${isActive 
                ? 'bg-sunshine-500 text-white shadow-lg shadow-sunshine-500/20' 
                : 'text-ocean-300 hover:bg-ocean-800 hover:text-white'}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-ocean-800 bg-ocean-900/50">
        <button className="flex items-center gap-3 px-3 py-3 text-ocean-300 hover:text-white transition w-full mb-1">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition w-full rounded-xl font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;