import React, { useState } from 'react';
import { BarChart3, TrendingDown, Zap, Factory, AlertCircle, CheckCircle2 } from 'lucide-react';
import EnergyChart from '../charts/EnergyChart';

const PolicySimulator = () => {
  // State: The strength of the policy (0 = Business as Usual, 100 = Radical Action)
  const [policyStrength, setPolicyStrength] = useState(20);

  // Derived Logic: Calculate Projected Temperature in 2100 based on slider
  // 0 strength = 3.6°C (Bad), 100 strength = 1.5°C (Goal)
  const projectedTemp = (3.6 - (policyStrength * 0.021)).toFixed(1);
  const isTargetMet = Number(projectedTemp) <= 1.5;

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      
      {/* --- HEADER --- */}
      <div>
        <div className="flex items-center gap-2 mb-2">
           <div className="bg-purple-100 p-1.5 rounded-lg">
             <BarChart3 className="w-5 h-5 text-purple-600" />
           </div>
           <span className="text-xs font-bold text-purple-600 tracking-widest uppercase">Decarbonization Model</span>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900">Policy Simulator</h1>
        <p className="text-slate-500 mt-2">
          Adjust global energy policies to see if you can limit warming to 1.5°C.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* --- LEFT: POLICY CONTROLS --- */}
        <div className="lg:w-1/3 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h2 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Factory className="w-5 h-5 text-slate-400" /> Policy Levers
            </h2>

            {/* Slider 1: Carbon Tax */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Global Carbon Tax</label>
                <span className="text-xs font-bold text-ocean-900 bg-ocean-50 px-2 py-1 rounded-md">
                  ${policyStrength * 2}/ton
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={policyStrength}
                onChange={(e) => setPolicyStrength(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-ocean-900"
              />
              <p className="text-xs text-slate-400 mt-2">
                Increases cost of fossil fuels, encouraging industry to switch to green alternatives.
              </p>
            </div>

            {/* Slider 2: Renewable Investment (Linked for demo simplicity) */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Renewable Subsidies</label>
                <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded-md">
                  High Priority
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-lg relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-green-500 transition-all duration-300"
                  style={{ width: `${policyStrength}%` }}
                ></div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Direct government funding for Solar and Wind infrastructure projects.
              </p>
            </div>
          </div>

          {/* Impact Summary Box */}
          <div className={`p-6 rounded-3xl border transition-all duration-500 ${isTargetMet ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <h3 className={`font-bold text-sm uppercase tracking-wide mb-2 ${isTargetMet ? 'text-green-800' : 'text-red-800'}`}>
              2100 Projection
            </h3>
            <div className="flex items-baseline gap-2">
               <span className={`text-5xl font-extrabold ${isTargetMet ? 'text-green-600' : 'text-red-600'}`}>
                 +{projectedTemp}°C
               </span>
               <span className="text-sm font-medium text-slate-500">warming</span>
            </div>
            
            <div className="flex items-center gap-2 mt-4">
              {isTargetMet ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-500" />
              )}
              <p className={`text-sm font-medium leading-tight ${isTargetMet ? 'text-green-700' : 'text-red-700'}`}>
                {isTargetMet 
                  ? "Success: Paris Agreement Goals Met." 
                  : "Failure: Catastrophic tipping points likely."}
              </p>
            </div>
          </div>
        </div>

        {/* --- RIGHT: DATA VISUALIZATION --- */}
        <div className="lg:w-2/3 space-y-6">
           {/* The Chart */}
           <EnergyChart policyStrength={policyStrength} />

           {/* Stats Grid */}
           <div className="grid grid-cols-3 gap-4">
             <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
               <div className="text-xs font-bold text-slate-400 uppercase mb-1">Coal Usage</div>
               <div className="text-xl font-bold text-slate-900">-{Math.floor(policyStrength * 0.8)}%</div>
               <div className="text-[10px] text-green-500 flex justify-center items-center gap-1"><TrendingDown className="w-3 h-3"/> Rapid Decline</div>
             </div>
             <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
               <div className="text-xs font-bold text-slate-400 uppercase mb-1">Clean Energy</div>
               <div className="text-xl font-bold text-slate-900">+{Math.floor(policyStrength * 1.2)}%</div>
               <div className="text-[10px] text-green-500 flex justify-center items-center gap-1"><Zap className="w-3 h-3"/> High Growth</div>
             </div>
             <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-center">
               <div className="text-xs font-bold text-slate-400 uppercase mb-1">Economic Cost</div>
               <div className="text-xl font-bold text-slate-900">${(policyStrength * 0.5).toFixed(1)}T</div>
               <div className="text-[10px] text-slate-400">Global GDP Impact</div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default PolicySimulator;