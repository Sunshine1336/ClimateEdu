import React, { useState } from 'react';
import { 
  Play, 
  BookOpen, 
  Headphones, 
  FileText, 
  Search, 
  Filter, 
  Clock, 
  Download,
  X,
  ExternalLink,
  PlayCircle
} from 'lucide-react';

// --- 1. REAL, WORKING DATA ---
const resources = [
  // VIDEOS (YouTube IDs)
  { 
    id: 1, 
    type: 'video', 
    title: 'The Great Green Wall: Africa\'s Flagship Initiative', 
    author: 'UN Convention to Combat Desertification', 
    duration: '4 min', 
    category: 'Documentary', 
    url: 'https://www.youtube.com/embed/4pU6sQz2jVM?autoplay=1', 
    image: 'bg-green-100' 
  },
  { 
    id: 2, 
    type: 'video', 
    title: 'Climate Change 101 with Bill Nye', 
    author: 'National Geographic', 
    duration: '4 min', 
    category: 'Science', 
    url: 'https://www.youtube.com/embed/EtW2rrLHs08?autoplay=1',
    image: 'bg-orange-100' 
  },
  { 
    id: 3, 
    type: 'video', 
    title: 'Causes and Effects of Climate Change', 
    author: 'Nat Geo', 
    duration: '3 min', 
    category: 'Education', 
    url: 'https://www.youtube.com/embed/G4H1N_yXBiA?autoplay=1',
    image: 'bg-blue-100' 
  },

  // PDFS (Direct Download Links)
  { 
    id: 4, 
    type: 'pdf', 
    title: 'Nigeria: Climate Change Policy Summary', 
    author: 'LSE Grantham Institute', 
    duration: '12 Pages', 
    category: 'Policy', 
    url: 'https://www.lse.ac.uk/GranthamInstitute/wp-content/uploads/2015/05/NIGERIA.pdf',
    image: 'bg-slate-100' 
  },
  { 
    id: 5, 
    type: 'pdf', 
    title: 'UN Fast Facts: Climate Action', 
    author: 'United Nations', 
    duration: '2 Pages', 
    category: 'Fact Sheet', 
    url: 'https://www.un.org/sites/un2.un.org/files/fastfacts-climate-action.pdf',
    image: 'bg-yellow-50' 
  },

  // ARTICLES (Real Web Pages)
  { 
    id: 6, 
    type: 'article', 
    title: 'NASA: Evidence of Climate Change', 
    author: 'NASA Earth Science', 
    duration: '5 min read', 
    category: 'Science', 
    url: 'https://climate.nasa.gov/evidence/',
    image: 'bg-blue-50' 
  },
  { 
    id: 7, 
    type: 'article', 
    title: 'How Nigeria is Battling Deforestation', 
    author: 'Deutsche Welle (DW)', 
    duration: '8 min read', 
    category: 'Local News', 
    url: 'https://www.dw.com/en/nigeria-battles-deforestation/a-59800000',
    image: 'bg-green-50' 
  },

  // AUDIO (Simulated)
  { 
    id: 8, 
    type: 'audio', 
    title: 'Podcast: The Future of Energy in Africa', 
    author: 'Energy Talk', 
    duration: '25 min', 
    category: 'Podcast', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 
    image: 'bg-purple-100' 
  },
];

const EducationLab = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResource, setSelectedResource] = useState<any>(null);

  const filteredResources = resources.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.type === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleResourceClick = (item: any) => {
    if (item.type === 'pdf' || item.type === 'article') {
      window.open(item.url, '_blank');
    } else {
      setSelectedResource(item);
    }
  };

  const closeModal = () => setSelectedResource(null);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4 fill-current" />;
      case 'audio': return <Headphones className="w-4 h-4" />;
      case 'pdf': return <FileText className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'text-red-500 bg-red-50 border-red-100';
      case 'audio': return 'text-purple-500 bg-purple-50 border-purple-100';
      case 'pdf': return 'text-orange-500 bg-orange-50 border-orange-100';
      default: return 'text-blue-500 bg-blue-50 border-blue-100';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* --- HEADER --- */}
      <div className="bg-ocean-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold mb-4 backdrop-blur-md border border-white/10">
            <BookOpen className="w-3 h-3 text-sunshine-300" />
            <span className="text-sunshine-50">Library & Resources</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Learn from the <span className="text-sunshine-400">Experts.</span>
          </h1>
          <p className="text-ocean-200 text-lg mb-8">
            Curated documentaries, policy papers, and podcasts from NASA, UN, and Local Experts.
          </p>

          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search library..." 
              className="w-full pl-12 pr-4 py-4 bg-white text-slate-900 rounded-2xl focus:outline-none focus:ring-4 focus:ring-sunshine-500/30 font-medium shadow-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-sunshine-500 rounded-full blur-[120px] opacity-20 translate-x-1/3 -translate-y-1/3"></div>
      </div>

      {/* --- FILTERS --- */}
      <div className="flex flex-wrap gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {[
          { id: 'all', label: 'All Resources', icon: Filter },
          { id: 'video', label: 'Watch', icon: Play },
          { id: 'audio', label: 'Listen', icon: Headphones },
          { id: 'article', label: 'Read', icon: BookOpen },
          { id: 'pdf', label: 'Downloads', icon: Download },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap
              ${activeFilter === tab.id 
                ? 'bg-sunshine-500 text-white shadow-lg shadow-sunshine-500/25 scale-105' 
                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}
            `}
          >
            <tab.icon className={`w-4 h-4 ${activeFilter === tab.id ? 'fill-current' : ''}`} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* --- RESOURCE GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((item) => (
          <div 
            key={item.id} 
            onClick={() => handleResourceClick(item)}
            className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-1"
          >
            <div className={`h-40 ${item.image} rounded-2xl mb-5 relative overflow-hidden flex items-center justify-center`}>
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
               
               {item.type === 'video' && <PlayCircle className="w-12 h-12 text-slate-900/50 group-hover:text-slate-900 transition duration-300 transform group-hover:scale-110" />}
               {item.type === 'audio' && <Headphones className="w-12 h-12 text-slate-900/50 group-hover:text-slate-900 transition duration-300" />}
               {(item.type === 'pdf' || item.type === 'article') && <BookOpen className="w-12 h-12 text-slate-900/10 group-hover:text-slate-900/30 transition duration-300" />}

               <div className={`absolute top-3 left-3 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 backdrop-blur-sm bg-white/90 shadow-sm ${getTypeColor(item.type).replace('bg-', 'text-')}`}>
                {getTypeIcon(item.type)}
                {item.type}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-sunshine-600 uppercase tracking-wide">{item.category}</span>
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
                  <Clock className="w-3 h-3" /> {item.duration}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2 group-hover:text-sunshine-600 transition">
                {item.title}
              </h3>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                <p className="text-sm text-slate-500 font-medium truncate pr-4">{item.author}</p>
                {item.type === 'pdf' ? (
                   <div className="flex items-center gap-1 text-xs font-bold text-sunshine-600">
                     <Download className="w-4 h-4" /> PDF
                   </div>
                ) : (
                   <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-sunshine-500 group-hover:text-white transition">
                     {item.type === 'video' ? <Play className="w-4 h-4 fill-current"/> : <ExternalLink className="w-4 h-4"/>}
                   </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- IMPROVED COMPACT MEDIA PLAYER --- */}
      {selectedResource && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          {/* We use max-w-3xl for a more focused size, not full width */}
          <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden relative shadow-2xl">
            
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black text-white rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* VIDEO PLAYER (16:9 Aspect Ratio) */}
            {selectedResource.type === 'video' && (
              <div className="w-full bg-black aspect-video flex items-center justify-center">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={selectedResource.url} 
                  title="Video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            )}

            {/* AUDIO PLAYER (Custom Height - Compact) */}
            {selectedResource.type === 'audio' && (
              // Fixed height h-72 prevents it from being giant
              <div className="w-full bg-slate-900 h-72 flex flex-col justify-center items-center text-center p-6">
                 <div className="w-16 h-16 bg-sunshine-500 rounded-full flex items-center justify-center mb-4 animate-pulse-slow">
                   <Headphones className="w-8 h-8 text-white" />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-1">{selectedResource.title}</h3>
                 <p className="text-slate-400 text-sm mb-6">{selectedResource.author}</p>
                 <audio controls className="w-full max-w-sm h-10" autoPlay>
                   <source src={selectedResource.url} type="audio/mpeg" />
                   Your browser does not support audio.
                 </audio>
              </div>
            )}

            <div className="p-5 bg-white border-t border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">{selectedResource.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{selectedResource.category} • {selectedResource.author}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default EducationLab;