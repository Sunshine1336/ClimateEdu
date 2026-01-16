import React, { useState, useEffect } from 'react';
import { Layers, Calendar, RefreshCw, Satellite, CheckCircle2, AlertTriangle } from 'lucide-react';
import PulseCard from './PulseCard';

const PlanetaryPulse = () => {
  // 1. STATE MANAGEMENT (Making it functional)
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Fake "Live Data" that we can update
  const [co2Level, setCo2Level] = useState(426.4);
  const [tempLevel, setTempLevel] = useState(1.48);

  // 2. THE FUNCTION TO SIMULATE REAL SATELLITE UPDATE
  const handleUpdate = () => {
    setIsSyncing(true);
    
    // Simulate a network delay (1.5 seconds)
    setTimeout(() => {
      // Randomly fluctuate the data slightly to look "Live"
      setCo2Level(prev => Number((prev + (Math.random() * 0.4 - 0.2)).toFixed(2)));
      setTempLevel(prev => Number((prev + (Math.random() * 0.02 - 0.01)).toFixed(3)));
      setLastUpdated(new Date().toLocaleTimeString());
      setIsSyncing(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      
      {/* --- HEADER CONTROLS --- */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span className="text-xs font-bold text-red-500 tracking-widest uppercase">Live Satellite Feed</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Planetary Pulse</h1>
          <p className="text-slate-500 mt-2 max-w-lg">
            Real-time telemetry from the Global Climate Network (GCN). Data is calibrated every 15 minutes.
          </p>
        </div>

        {/* The Action Bar */}
        <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          
          {/* Functional Date Picker */}
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Calendar className="w-4 h-4" />
            </div>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sunshine-500 focus:border-transparent transition cursor-pointer hover:bg-slate-100"
            />
          </div>

          <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

          {/* Functional Update Button */}
          <button 
            onClick={handleUpdate}
            disabled={isSyncing}
            className={`
              flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300
              ${isSyncing 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-ocean-900 text-white hover:bg-ocean-800 shadow-lg shadow-ocean-900/20 active:scale-95'}
            `}
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Syncing...' : 'Update Data'}
          </button>
        </div>
      </div>

      {/* --- THE "MISSION CONTROL" VISUALIZATION --- */}
      <div className="relative w-full h-[500px] bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl ring-4 ring-slate-50 ring-offset-2">
        
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,_#1e3a8a,_#0f172a_60%,_#000000)] opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

        {/* The "Earth" (CSS Representation) */}
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-600 via-cyan-500 to-blue-400 rounded-full blur-md opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2">
             
        </div>

        {/* Floating Data HUD (Heads Up Display) */}
        <div className="absolute top-8 left-8 space-y-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-64 animate-fade-in">
             <div className="flex items-center gap-3 text-cyan-300 mb-2">
               <Satellite className="w-5 h-5" />
               <span className="text-xs font-bold uppercase tracking-widest">Active Connection</span>
             </div>
             <div className="flex justify-between text-xs text-slate-300 font-mono">
                <span>LAT: 09.082 N</span>
                <span>LNG: 08.675 E</span>
             </div>
             <div className="mt-2 text-[10px] text-slate-400">Last Packet: {lastUpdated}</div>
          </div>
        </div>

        {/* Layer Controls - Glassmorphism Style */}
        <div className="absolute top-8 right-8">
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-1 rounded-2xl flex flex-col gap-1 w-48">
             <div className="px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Layers className="w-4 h-4" /> View Layers
             </div>
             
             {['CO2 Emissions', 'Sea Surface Temp', 'Deforestation'].map((layer, i) => (
               <label key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 cursor-pointer transition group">
                 <span className="text-sm text-slate-200 font-medium">{layer}</span>
                 <div className="relative w-10 h-5 bg-white/20 rounded-full group-hover:bg-cyan-500/20 transition">
                   <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-all ${i === 0 ? 'translate-x-5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]' : ''}`}></div>
                 </div>
               </label>
             ))}
          </div>
        </div>
      </div>

      {/* --- LIVE DATA GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PulseCard 
          title="Carbon Dioxide" 
          value={co2Level.toString()} // Using State
          unit="ppm" 
          change="+2.4%" 
          isPositiveBad={true} 
          color="#ef4444" 
          data={[418, 419, 421, 422, 424, 425, 426]} 
        />
        <PulseCard 
          title="Global Temp" 
          value={tempLevel.toString()} // Using State
          unit="°C" 
          change="+0.9%" 
          isPositiveBad={true} 
          color="#f97316" 
          data={[1.1, 1.2, 1.15, 1.3, 1.35, 1.42, 1.48]} 
        />
        {/* Static Cards for now */}
        <PulseCard 
          title="Arctic Sea Ice" 
          value="4.21" 
          unit="M km²" 
          change="-12.8%" 
          isPositiveBad={false} 
          color="#3b82f6" 
          data={[6.5, 6.2, 5.8, 5.5, 5.1, 4.8, 4.21]} 
        />
        <PulseCard 
          title="Sea Level" 
          value="104" 
          unit="mm" 
          change="+3.4%" 
          isPositiveBad={true} 
          color="#06b6d4" 
          data={[88, 92, 94, 96, 99, 101, 104]} 
        />
      </div>

      {/* --- SYSTEM ALERTS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-gradient-to-r from-ocean-900 to-ocean-800 rounded-2xl p-6 text-white flex items-center justify-between shadow-xl">
          <div>
            <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
              <CheckCircle2 className="text-green-400" /> All Systems Nominal
            </h3>
            <p className="text-blue-200 text-sm">Data stream from Sentinel-6 satellite is stable. Next scheduled calibration in 4 hours.</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex items-start gap-4">
           <AlertTriangle className="text-amber-500 w-6 h-6 shrink-0" />
           <div>
             <h4 className="font-bold text-amber-800 text-sm mb-1">Anomaly Detected</h4>
             <p className="text-amber-700 text-xs leading-relaxed">Unusual heat signature detected in Northern Hemisphere (Region 4). Analyst review recommended.</p>
           </div>
        </div>
      </div>

    </div>
  );
};

export default PlanetaryPulse;