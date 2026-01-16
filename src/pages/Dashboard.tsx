import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  CloudRain, 
  Wind, 
  ArrowUpRight, 
  BookOpen, 
  Flame, 
  Trophy,
  MoreHorizontal,
  PlayCircle,
  MapPin
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const Dashboard = () => {
  // --- STATE FOR LIVE DATA ---
  const [date, setDate] = useState(new Date());
  const [location, setLocation] = useState("Detecting Location...");
  const [greeting, setGreeting] = useState("Good Morning");
  
  // GET THE SAVED NAME (Or default to 'Future Leader')
  const [userName, setUserName] = useState(localStorage.getItem('sunshineUser') || 'Future Leader');

  // 1. LIVE CLOCK & GREETING EFFECT
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setDate(now);
      
      const hour = now.getHours();
      if (hour < 12) setGreeting("Good Morning");
      else if (hour < 18) setGreeting("Good Afternoon");
      else setGreeting("Good Evening");
    }, 1000); // Updates every second

    return () => clearInterval(timer);
  }, []);

  // 2. LIVE LOCATION DETECTION EFFECT
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Free API to get City Name
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const data = await response.json();
          setLocation(`${data.city || data.locality}, ${data.countryName}`);
        } catch (error) {
          console.error("Could not fetch city name", error);
          setLocation("Kano, Nigeria");
        }
      });
    } else {
      setLocation("Location Unavailable");
    }
  }, []);

  // Format the date nicely
  const formattedDate = date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  const activityData = [
    { day: 'Mon', minutes: 15 },
    { day: 'Tue', minutes: 45 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 60 },
    { day: 'Fri', minutes: 20 },
    { day: 'Sat', minutes: 45 },
    { day: 'Sun', minutes: 10 },
  ];

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      
      {/* --- SECTION 1: HEADER & WELCOME --- */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            {greeting}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunshine-500 to-orange-600">
              {userName}.
            </span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium flex items-center gap-2">
            <span>{formattedDate}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
            <span className="flex items-center gap-1 text-ocean-800 bg-ocean-50 px-2 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
               <MapPin className="w-3 h-3" /> {location}
            </span>
          </p>
        </div>
        
        {/* Daily Streak Pill */}
        <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-slate-200 shadow-sm">
           <div className="bg-orange-100 p-2 rounded-full">
             <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-pulse" />
           </div>
           <div>
             <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Daily Streak</div>
             <div className="text-lg font-bold text-slate-900 leading-none">12 Days</div>
           </div>
        </div>
      </div>

      {/* --- SECTION 2: THE BENTO GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">
        
        {/* CARD A: HERO */}
        <div className="md:col-span-2 bg-ocean-900 rounded-[2rem] p-8 text-white relative overflow-hidden group cursor-pointer transition-transform hover:scale-[1.01] hover:shadow-2xl">
           <div className="relative z-10 flex flex-col h-full justify-between">
             <div>
               <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-lg text-xs font-bold mb-4 text-blue-200">
                 Continue Learning
               </span>
               <h2 className="text-3xl font-bold mb-2">Ocean Acidification</h2>
               <p className="text-blue-200 max-w-sm">Module 4 • Chapter 2: The Coral Bleaching Event</p>
             </div>
             
             <div className="flex items-center gap-4 mt-6">
               <button className="bg-sunshine-500 hover:bg-sunshine-600 text-white px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-sunshine-500/20">
                 <PlayCircle className="w-5 h-5 fill-current" /> Resume Lesson
               </button>
               <span className="text-sm font-medium text-blue-300">85% Complete</span>
             </div>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-40 group-hover:opacity-60 transition duration-500"></div>
           <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-ocean-900 to-transparent"></div>
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        {/* CARD B: LOCAL WEATHER */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div>
               <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
                 <Wind className="w-4 h-4" /> Air Quality
               </div>
               <div className="text-2xl font-bold text-slate-900">Moderate</div>
               <div className="text-sm text-yellow-600 font-medium">AQI: 65</div>
             </div>
             <div className="bg-yellow-100 p-3 rounded-full">
               <Sun className="w-6 h-6 text-yellow-600" />
             </div>
           </div>
           <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[10px] text-slate-400 mb-1">10 AM</p>
                <Sun className="w-4 h-4 mx-auto text-orange-400 mb-1" />
                <p className="text-xs font-bold text-slate-700">35°</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 mb-1">2 PM</p>
                <Sun className="w-4 h-4 mx-auto text-orange-400 mb-1" />
                <p className="text-xs font-bold text-slate-700">38°</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 mb-1">6 PM</p>
                <Wind className="w-4 h-4 mx-auto text-slate-400 mb-1" />
                <p className="text-xs font-bold text-slate-700">32°</p>
              </div>
           </div>
        </div>

        {/* CARD C: IMPACT TRACKER */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-[2rem] border border-green-100 flex flex-col justify-between relative overflow-hidden">
           <div className="relative z-10">
             <div className="flex items-center gap-2 text-green-700 text-xs font-bold uppercase tracking-widest mb-2">
               <Trophy className="w-4 h-4" /> My Impact
             </div>
             <div className="text-4xl font-extrabold text-green-800 mb-1">128</div>
             <div className="text-sm font-medium text-green-600">kg CO₂ Saved</div>
           </div>
           
           <div className="relative z-10 mt-4">
             <div className="w-full bg-white/50 h-2 rounded-full overflow-hidden mb-2">
               <div className="bg-green-500 h-full w-[75%] rounded-full"></div>
             </div>
             <div className="flex justify-between text-[10px] text-green-700 font-bold uppercase">
               <span>Level 4</span>
               <span>Goal: 150kg</span>
             </div>
           </div>
           <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-200 rounded-full blur-xl opacity-50"></div>
        </div>

        {/* CARD D: LEARNING ACTIVITY */}
        <div className="md:col-span-2 lg:col-span-2 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-bold text-slate-900 flex items-center gap-2">
               <BookOpen className="w-5 h-5 text-slate-400" /> Learning Activity
             </h3>
             <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition">
               <MoreHorizontal className="w-5 h-5" />
             </button>
           </div>
           
           <div className="h-40 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={activityData}>
                 <defs>
                   <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                 <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                   cursor={{ stroke: '#f59e0b', strokeWidth: 1, strokeDasharray: '4 4' }}
                 />
                 <Area 
                   type="monotone" 
                   dataKey="minutes" 
                   stroke="#f59e0b" 
                   strokeWidth={3}
                   fillOpacity={1} 
                   fill="url(#colorActivity)" 
                 />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* CARD E: COMMUNITY HIGHLIGHT */}
        <div className="md:col-span-1 bg-slate-900 p-6 rounded-[2rem] text-white flex flex-col justify-between cursor-pointer group hover:bg-slate-800 transition">
           <div className="flex items-start justify-between">
             <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-xl">🇳🇬</div>
             <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white transition" />
           </div>
           <div>
             <h4 className="font-bold text-lg leading-tight mb-1">Tech Hub Kano</h4>
             <p className="text-sm text-slate-400">Tomorrow @ 4pm</p>
             <div className="flex -space-x-2 mt-4">
               {[1,2,3].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700"></div>
               ))}
               <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">+24</div>
             </div>
           </div>
        </div>

        {/* CARD F: QUICK ACTION */}
        <div className="md:col-span-1 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center cursor-pointer hover:border-sunshine-300 transition group">
           <div className="w-16 h-16 bg-sunshine-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-sunshine-100 transition">
             <Sun className="w-8 h-8 text-sunshine-500" />
           </div>
           <h4 className="font-bold text-slate-900">Daily Challenge</h4>
           <p className="text-xs text-slate-500 mt-1 px-4">Log your plastic-free meal today.</p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;