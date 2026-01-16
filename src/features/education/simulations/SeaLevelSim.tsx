import React, { useState } from 'react';
import { AlertTriangle, Info, RefreshCcw } from 'lucide-react';

const SeaLevelSim = () => {
  // State: Temperature Increase (0°C to 5°C)
  const [temp, setTemp] = useState(0);

  // Derived Values based on science logic
  // Every 1°C approx 2m sea level rise (simplified for demo)
  const waterHeight = temp * 15; 
  const peopleDisplaced = Math.floor(temp * 12.5); // In millions

  return (
    <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700 relative">
      
      {/* --- THE VISUALIZATION WINDOW --- */}
      <div className="relative h-96 w-full bg-sky-900 overflow-hidden group">
        
        {/* 1. Sky & Sun */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-100"></div>
        <div className="absolute top-10 right-10 w-16 h-16 bg-yellow-400 rounded-full blur-xl opacity-80"></div>

        {/* 2. The City Skyline (CSS Art) */}
        <div className="absolute bottom-0 left-0 right-0 h-48 flex items-end justify-center px-10 z-10">
          <div className="w-16 h-32 bg-slate-800 mx-1"></div>
          <div className="w-20 h-48 bg-slate-700 mx-1"></div>
          <div className="w-12 h-24 bg-slate-800 mx-1"></div>
          <div className="w-24 h-40 bg-slate-600 mx-1"></div>
          <div className="w-28 h-20 bg-slate-800 mx-1 rounded-t-xl"></div>
        </div>

        {/* 3. The Land Mass */}
        <div className="absolute bottom-0 w-full h-12 bg-green-700 z-20"></div>

        {/* 4. THE RISING WATER (Animated Overlay) */}
        <div 
          className="absolute bottom-0 w-full bg-blue-500/80 backdrop-blur-sm z-30 transition-all duration-700 ease-out border-t border-blue-300"
          style={{ height: `${20 + waterHeight}px` }} // Starts at 20px, grows with temp
        >
          {/* Waves Animation */}
          <div className="absolute -top-3 w-full h-4 bg-blue-500/80 rounded-[50%] blur-sm animate-pulse"></div>
        </div>

        {/* 5. Warning Overlay (Appears at high temp) */}
        {temp >= 3 && (
           <div className="absolute inset-0 bg-red-500/20 z-40 flex items-center justify-center animate-fade-in">
             <div className="bg-red-600 text-white px-6 py-3 rounded-full font-bold shadow-xl animate-bounce flex items-center gap-2">
               <AlertTriangle className="w-5 h-5" /> CRITICAL: City Submerged
             </div>
           </div>
        )}
      </div>

      {/* --- CONTROL PANEL --- */}
      <div className="p-8 bg-slate-900 text-white">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          
          {/* Controls */}
          <div className="w-full md:w-1/2 space-y-4">
             <div className="flex justify-between items-center mb-2">
               <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Global Warming Projection</label>
               <button onClick={() => setTemp(0)} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                 <RefreshCcw className="w-3 h-3" /> Reset
               </button>
             </div>
             
             {/* The Slider */}
             <div className="relative pt-6 pb-2">
               <input 
                 type="range" 
                 min="0" 
                 max="5" 
                 step="0.5" 
                 value={temp}
                 onChange={(e) => setTemp(Number(e.target.value))}
                 className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sunshine-500"
               />
               {/* Tick Marks */}
               <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                 <span>+0°C</span>
                 <span>+1°C</span>
                 <span>+2°C</span>
                 <span>+3°C</span>
                 <span>+4°C</span>
                 <span>+5°C</span>
               </div>
             </div>
             <p className="text-slate-400 text-sm italic mt-2">
               <Info className="w-4 h-4 inline mr-1" />
               Drag slider to see impact on coastal infrastructure.
             </p>
          </div>

          {/* Real-time Stats */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
             <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
               <span className="text-slate-400 text-xs font-bold uppercase">Sea Level Rise</span>
               <div className="text-3xl font-bold text-cyan-400 mt-1">
                 +{waterHeight / 10} <span className="text-sm text-slate-500">meters</span>
               </div>
             </div>
             <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
               <span className="text-slate-400 text-xs font-bold uppercase">People Displaced</span>
               <div className={`text-3xl font-bold mt-1 transition-colors ${temp > 2 ? 'text-red-500' : 'text-white'}`}>
                 {peopleDisplaced} <span className="text-sm text-slate-500">million</span>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SeaLevelSim;