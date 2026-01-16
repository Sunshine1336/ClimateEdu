import React, { useState } from 'react';
import { Users, MessageCircle, TrendingUp, ThumbsUp, ThumbsDown } from 'lucide-react';
import ActionMap from '../maps/ActionMap';

const CommunityHub = () => {
  // State for the "Poll"
  const [hasVoted, setHasVoted] = useState(false);
  const [yesVotes, setYesVotes] = useState(64);

  const handleVote = () => {
    setHasVoted(true);
    setYesVotes(prev => prev + 1);
  };

  return (
    <div className="animate-fade-in space-y-8 pb-12">
      
      {/* --- HEADER --- */}
      <div>
        <div className="flex items-center gap-2 mb-2">
           <div className="bg-orange-100 p-1.5 rounded-lg">
             <Users className="w-5 h-5 text-orange-600" />
           </div>
           <span className="text-xs font-bold text-orange-600 tracking-widest uppercase">Local Action Network</span>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900">Community Hub</h1>
        <p className="text-slate-500 mt-2">
          Connect with 12,400+ climate advocates in Lagos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN: THE MAP (2/3 width) --- */}
        <div className="lg:col-span-2 space-y-6">
          <ActionMap />
          
          {/* Discussion Feed Preview */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-slate-400" /> Recent Discussions
            </h3>
            <div className="space-y-4">
              {[
                { user: 'Sarah A.', topic: 'Flooding in Lekki Phase 1', time: '2h ago', comments: 24 },
                { user: 'David O.', topic: 'Solar panel installation group buy?', time: '5h ago', comments: 18 },
                { user: 'Green Lagos', topic: 'Tree planting drive this Saturday', time: '1d ago', comments: 56 },
              ].map((post, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sunshine-400 to-orange-400 flex items-center justify-center text-white font-bold text-sm">
                      {post.user.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{post.topic}</h4>
                      <p className="text-xs text-slate-500">Posted by {post.user} • {post.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                    <MessageCircle className="w-3 h-3" /> {post.comments}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: SENTIMENT & POLLS (1/3 width) --- */}
        <div className="space-y-6">
          
          {/* 1. Sentiment Tracker (Yale Style) */}
          <div className="bg-ocean-900 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-blue-200 uppercase tracking-widest mb-1">Public Opinion</h3>
              <p className="text-2xl font-bold mb-6">"Is Climate Change a major threat?"</p>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Lagos Consensus</span>
                  <span>78% Yes</span>
                </div>
                <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
                  <div className="bg-sunshine-500 h-full w-[78%]"></div>
                </div>
              </div>
              
              <div className="mb-2">
                <div className="flex justify-between text-sm font-medium mb-2 opacity-75">
                  <span>National Average</span>
                  <span>62% Yes</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-white/50 h-full w-[62%]"></div>
                </div>
              </div>
            </div>
            {/* Decoration */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sunshine-500 blur-[60px] opacity-30 rounded-full"></div>
          </div>

          {/* 2. Interactive Poll */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-sunshine-600" /> Weekly Poll
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Should the government ban single-use styrofoam boxes in markets?
            </p>

            {!hasVoted ? (
              <div className="space-y-3">
                <button 
                  onClick={handleVote}
                  className="w-full py-3 rounded-xl border-2 border-slate-100 hover:border-green-500 hover:bg-green-50 hover:text-green-700 transition font-bold flex items-center justify-center gap-2 group"
                >
                  <ThumbsUp className="w-4 h-4 text-slate-400 group-hover:text-green-500" /> Yes, ban them
                </button>
                <button 
                  onClick={handleVote}
                  className="w-full py-3 rounded-xl border-2 border-slate-100 hover:border-red-500 hover:bg-red-50 hover:text-red-700 transition font-bold flex items-center justify-center gap-2 group"
                >
                  <ThumbsDown className="w-4 h-4 text-slate-400 group-hover:text-red-500" /> No, keep them
                </button>
              </div>
            ) : (
              <div className="animate-fade-in bg-slate-50 p-4 rounded-2xl text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ThumbsUp className="w-6 h-6 fill-current" />
                </div>
                <h4 className="font-bold text-slate-900">Thanks for voting!</h4>
                <p className="text-xs text-slate-500 mt-1">You and {yesVotes} others voted Yes.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CommunityHub;