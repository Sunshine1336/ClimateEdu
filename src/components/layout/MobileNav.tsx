import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Globe, 
  Brain, 
  FlaskConical, 
  Users,
} from 'lucide-react';

const MobileNav = () => {
  // We show fewer items on mobile to keep it clean
  const navItems = [
    { icon: LayoutDashboard, label: 'Home', path: '/app/dashboard' },
    { icon: Globe, label: 'Pulse', path: '/app/pulse' }, 
    { icon: Brain, label: 'Myths', path: '/app/myths' }, 
    { icon: FlaskConical, label: 'Labs', path: '/app/education' }, 
    { icon: Users, label: 'Map', path: '/app/community' }, 
  ];

  return (
    // "md:hidden" -> Visible on Mobile, Hidden on Desktop
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex flex-col items-center justify-center w-full h-full space-y-1
              ${isActive 
                ? 'text-sunshine-500' 
                : 'text-slate-400 hover:text-slate-600'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-bold">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;