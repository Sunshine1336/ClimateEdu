import React, { useState } from 'react';
import { MapPin, Users, ArrowRight } from 'lucide-react';

// Mock Data for "Pins" on the map
const locations = [
  { id: 1, name: 'Lagos Island Hub', type: 'Cleanup', members: 124, top: '40%', left: '45%' },
  { id: 2, name: 'Victoria Island Solar', type: 'Workshop', members: 85, top: '45%', left: '48%' },
  { id: 3, name: 'Ikeja Green Initiative', type: 'Protest', members: 340, top: '30%', left: '40%' },
  { id: 4, name: 'Lekki Conservation', type: 'Research', members: 56, top: '50%', left: '55%' },
];

const ActionMap = () => {
  const [activePin, setActivePin] = useState<number | null>(null);

  return (
    <div className="relative w-full h-[500px] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 group">
      
      {/* 1. STYLIZED MAP BACKGROUND */}
      {/* We use a grayscale pattern to look like a professional GIS tool */}
      <div className="absolute inset-0 bg-[#e5e7eb] opacity-60"></div>
      <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Lagos_OpenStreetMap.png/640px-Lagos_OpenStreetMap.png')] bg-cover bg-center grayscale opacity-30 mix-blend-multiply"></div>
      
      {/* Grid Overlay for "Tech" feel */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

      {/* 2. MAP PINS */}
      {locations.map((loc) => (
        <button
          key={loc.id}
          onClick={() => setActivePin(loc.id)}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 group/pin focus:outline-none"
          style={{ top: loc.top, left: loc.left }}
        >
          {/* The Pulse Animation */}
          <span className="absolute inline-flex h-full w-full rounded-full bg-sunshine-400 opacity-75 animate-ping group-hover/pin:animation-none"></span>
          
          {/* The Pin Icon */}
          <div className={`relative p-2 rounded-full shadow-lg transition-transform hover:scale-110 ${activePin === loc.id ? 'bg-ocean-900 text-white scale-125' : 'bg-white text-ocean-900'}`}>
            <MapPin className="w-5 h-5 fill-current" />
          </div>

          {/* Tooltip (Only visible when active or hovered) */}
          <div className={`
            absolute bottom-12 left-1/2 -translate-x-1/2 w-48 bg-white p-4 rounded-xl shadow-xl border border-slate-100 text-left z-20 transition-all duration-300
            ${activePin === loc.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
          `}>
            <h4 className="font-bold text-slate-900 text-sm">{loc.name}</h4>
            <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase mt-1 mb-2">
              {loc.type}
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Users className="w-3 h-3" />
              <span>{loc.members} Active Members</span>
            </div>
            <button className="mt-3 w-full py-1.5 bg-sunshine-500 text-white text-xs font-bold rounded-lg hover:bg-sunshine-600 transition flex items-center justify-center gap-1">
              Join Group <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </button>
      ))}

      {/* Map Controls */}
      <div className="absolute bottom-6 right-6 bg-white p-2 rounded-xl shadow-lg border border-slate-100 flex flex-col gap-2">
        <button className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-50 rounded-lg font-bold">+</button>
        <button className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-50 rounded-lg font-bold">-</button>
      </div>

      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm border border-slate-100">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Region</div>
        <div className="text-lg font-bold text-slate-900">Lagos, Nigeria</div>
      </div>
    </div>
  );
};

export default ActionMap;