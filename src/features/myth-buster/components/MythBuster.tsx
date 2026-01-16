import React, { useState } from 'react';
import { 
  Brain, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Thermometer, 
  Sun, 
  CloudRain, 
  Leaf,
  X,
  BookOpen
} from 'lucide-react';

// --- REAL SCIENTIFIC DATA ---
const myths = [
  {
    id: 1,
    icon: Thermometer,
    myth: "The climate has changed before, so this is just a natural cycle.",
    shortFact: "Current warming is happening 10x faster than previous ice age recoveries.",
    source: "NASA Earth Observatory",
    color: "bg-red-50 text-red-600",
    article: {
      headline: "It's not a cycle, it's a spike.",
      body: "While Earth's climate does change naturally over hundreds of thousands of years due to orbit shifts (Milankovitch cycles), the current warming is different. \n\nNatural cycles take 5,000 years to warm the planet by 5 degrees. We have seen nearly that much warming in just 100 years. The speed of this change corresponds exactly with the industrial revolution and the release of CO2, not natural orbital mechanics.",
      stat: "10x Faster Warming"
    }
  },
  {
    id: 2,
    icon: Sun,
    myth: "It's the Sun getting hotter, not us.",
    shortFact: "Solar energy has actually decreased since the 1970s while Earth warmed.",
    source: "IPCC 6th Assessment Report",
    color: "bg-orange-50 text-orange-600",
    article: {
      headline: "The Sun is cooling down.",
      body: "Scientists have tracked the amount of solar energy hitting Earth since the 1950s. The data shows that solar activity has actually dropped slightly in the last few decades.\n\nIf the Sun were responsible, the entire atmosphere would warm. Instead, we see the lower atmosphere warming (trapping heat) while the upper atmosphere cools. This is the 'fingerprint' of Greenhouse Gases, not the Sun.",
      stat: "Solar Output ↓"
    }
  },
  {
    id: 3,
    icon: Leaf,
    myth: "Plants need CO2, so more of it is good for nature.",
    shortFact: "Excess CO2 causes heat stress, drought, and less nutritious crops.",
    source: "Scientific American",
    color: "bg-green-50 text-green-600",
    article: {
      headline: "You can have too much of a good thing.",
      body: "While plants do need CO2 to grow, they also need water, nitrogen, and a stable temperature. Global warming disrupts these other needs.\n\nStudies show that crops grown in high-CO2 environments lose nutritional value (less protein and zinc) and suffer from 'Heat Stress.' Furthermore, rising CO2 drives droughts and floods, which kill plants regardless of how much 'food' (CO2) is in the air.",
      stat: "-10% Crop Nutrition"
    }
  },
  {
    id: 4,
    icon: CloudRain,
    myth: "It's cold outside today, so global warming is fake.",
    shortFact: "Weather is temporary (today); Climate is long-term (decades).",
    source: "National Geographic",
    color: "bg-blue-50 text-blue-600",
    article: {
      headline: "Weather ≠ Climate.",
      body: "Confusing weather with climate is like confusing your mood with your personality. Just because you are sad today doesn't mean you are a depressed person.\n\nIronically, a warming planet weakens the 'Polar Vortex,' causing cold arctic air to spill south. So, extreme sudden cold snaps are actually a symptom of the destabilized global climate system.",
      stat: "Global Avg ↑"
    }
  },
  {
    id: 5,
    icon: Brain,
    myth: "Scientists don't agree on the cause.",
    shortFact: "97-99% of climate scientists agree humans are causing global warming.",
    source: "Cornell University Study (2021)",
    color: "bg-purple-50 text-purple-600",
    article: {
      headline: "The Consensus is clear.",
      body: "In the scientific community, there is no debate. A 2021 review of over 88,000 climate studies found that 99.9% of peer-reviewed papers agree that climate change is mainly caused by human activity.\n\nThe 'debate' you see on TV is usually between a scientist and a politician, not between two scientists.",
      stat: "99% Consensus"
    }
  }
];

const MythBuster = () => {
  const [selectedMyth, setSelectedMyth] = useState<typeof myths[0] | null>(null);

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* --- HEADER --- */}
      <div className="bg-ocean-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold mb-4 backdrop-blur-md border border-white/10">
            <Brain className="w-3 h-3 text-sunshine-300" />
            <span className="text-sunshine-50">Scientific Debunking</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Separating <span className="text-sunshine-400">Fact</span> from Fiction.
          </h1>
          <p className="text-ocean-200 text-lg">
            Common climate myths debunked with hard data and scientific consensus.
          </p>
        </div>
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-sunshine-500 rounded-full blur-[100px] opacity-20 translate-x-1/4 -translate-y-1/4"></div>
      </div>

      {/* --- MYTH GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myths.map((item) => (
          <div 
            key={item.id}
            onClick={() => setSelectedMyth(item)}
            className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 relative overflow-hidden"
          >
            {/* Hover Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-sunshine-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="px-3 py-1 bg-red-100 text-red-600 text-[10px] font-bold uppercase tracking-wider rounded-full">
                  Myth
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-ocean-700 transition">
                "{item.myth}"
              </h3>

              <div className="flex items-center gap-2 text-sunshine-600 font-bold text-sm mt-4">
                <span>Read the Truth</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- FACT SHEET MODAL --- */}
      {selectedMyth && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ocean-900/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden relative shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Header Image/Color Area */}
            <div className={`h-32 ${selectedMyth.color.split(' ')[0]} w-full relative flex items-center justify-center overflow-hidden`}>
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
              <selectedMyth.icon className={`w-16 h-16 ${selectedMyth.color.split(' ')[1]} opacity-20 scale-150 transform rotate-12`} />
              
              <button 
                onClick={() => setSelectedMyth(null)}
                className="absolute top-4 right-4 bg-white/50 hover:bg-white p-2 rounded-full backdrop-blur-sm transition"
              >
                <X className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-8 overflow-y-auto">
              
              {/* The Myth */}
              <div className="flex items-start gap-3 mb-8 opacity-75">
                <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase tracking-wide mb-1">The Myth</p>
                  <h3 className="text-lg font-medium text-slate-500 italic">"{selectedMyth.myth}"</h3>
                </div>
              </div>

              <div className="h-px w-full bg-slate-100 mb-8"></div>

              {/* The Reality (Headline) */}
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle2 className="w-8 h-8 text-sunshine-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-sunshine-600 uppercase tracking-wide mb-1">The Science</p>
                  <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                    {selectedMyth.article.headline}
                  </h2>
                </div>
              </div>

              {/* The Article Body */}
              <div className="pl-11 space-y-6">
                <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line">
                  {selectedMyth.article.body}
                </p>

                {/* Key Stat Box */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-lg">📊</div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">Key Data Point</p>
                    <p className="font-bold text-slate-900">{selectedMyth.article.stat}</p>
                  </div>
                </div>

                {/* Source */}
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mt-8 pt-4 border-t border-slate-100">
                  <BookOpen className="w-4 h-4" />
                  Source: {selectedMyth.source}
                </div>
              </div>

            </div>

            {/* Sticky Footer Button */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <button 
                onClick={() => setSelectedMyth(null)}
                className="w-full py-4 bg-ocean-900 text-white rounded-xl font-bold hover:bg-ocean-800 transition shadow-lg shadow-ocean-900/20"
              >
                Understood
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default MythBuster;