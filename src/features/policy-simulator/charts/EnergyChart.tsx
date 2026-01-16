import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface EnergyChartProps {
  policyStrength: number; // 0 to 100
}

const EnergyChart = ({ policyStrength }: EnergyChartProps) => {
  // Generate data based on the "Policy Strength" slider
  // As policy gets stronger, Renewables go UP, Fossil Fuels go DOWN
  const data = [
    { year: '2025', coal: 30, oil: 35, renewables: 15, nuclear: 10 },
    { year: '2030', coal: 28 - (policyStrength * 0.2), oil: 34 - (policyStrength * 0.1), renewables: 20 + (policyStrength * 0.3), nuclear: 10 },
    { year: '2035', coal: 25 - (policyStrength * 0.3), oil: 30 - (policyStrength * 0.2), renewables: 28 + (policyStrength * 0.5), nuclear: 11 },
    { year: '2040', coal: 20 - (policyStrength * 0.4), oil: 25 - (policyStrength * 0.3), renewables: 38 + (policyStrength * 0.7), nuclear: 12 },
    { year: '2045', coal: 15 - (policyStrength * 0.45), oil: 18 - (policyStrength * 0.4), renewables: 50 + (policyStrength * 0.9), nuclear: 12 },
    { year: '2050', coal: 10 - (policyStrength * 0.5), oil: 10 - (policyStrength * 0.5), renewables: 65 + (policyStrength * 1.0), nuclear: 13 },
  ];

  return (
    <div className="h-[350px] w-full bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
      <h3 className="text-sm font-bold text-slate-500 mb-6 uppercase tracking-wider text-center">Global Energy Mix Projection (TwH)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#84cc16" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#84cc16" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorOil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#64748b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorCoal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e293b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#1e293b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="year" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
          />
          <Area type="monotone" dataKey="coal" stackId="1" stroke="#1e293b" fill="url(#colorCoal)" name="Coal" />
          <Area type="monotone" dataKey="oil" stackId="1" stroke="#64748b" fill="url(#colorOil)" name="Oil & Gas" />
          <Area type="monotone" dataKey="nuclear" stackId="1" stroke="#8b5cf6" fill="#ddd6fe" name="Nuclear" />
          <Area type="monotone" dataKey="renewables" stackId="1" stroke="#84cc16" fill="url(#colorRen)" name="Renewables" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EnergyChart;