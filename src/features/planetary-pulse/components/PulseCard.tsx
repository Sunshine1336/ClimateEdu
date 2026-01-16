import React from 'react';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

// Define what data a card needs
interface PulseCardProps {
  title: string;
  value: string;
  unit: string;
  change: string;
  isPositiveBad: boolean; // If rising is bad (like CO2), make it red
  data: number[]; // Fake data for the mini-chart
  color: string;
}

const PulseCard = ({ title, value, unit, change, isPositiveBad, data, color }: PulseCardProps) => {
  // Convert simple array to object array for Recharts
  const chartData = data.map((val, i) => ({ i, val }));
  
  const isRising = change.includes('+');
  // Determine color status: If it's rising and that's bad (CO2), use Red. Otherwise Green.
  const statusColor = (isRising === isPositiveBad) ? 'text-red-500' : 'text-green-500';

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-slate-500 font-medium text-sm flex items-center gap-2">
          {title}
          <Info className="w-3 h-3 text-slate-300 cursor-help" />
        </h3>
        <span className={`text-xs font-bold px-2 py-1 rounded-full bg-slate-50 ${statusColor} flex items-center gap-1`}>
          {isRising ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {change}
        </span>
      </div>

      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</span>
        <span className="text-sm font-semibold text-slate-400">{unit}</span>
      </div>

      {/* Mini Sparkline Chart */}
      <div className="h-16 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`color-${title}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Tooltip cursor={false} contentStyle={{ display: 'none' }} />
            <Area 
              type="monotone" 
              dataKey="val" 
              stroke={color} 
              strokeWidth={2}
              fillOpacity={1} 
              fill={`url(#color-${title})`} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PulseCard;