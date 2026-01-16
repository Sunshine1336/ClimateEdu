import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Mail, Lock, User, ArrowRight } from 'lucide-react';

const SignUp = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Save the name to browser memory
    localStorage.setItem('sunshineUser', fullName);
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        <div className="bg-sunshine-500 p-8 text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
              <Sun className="text-white w-6 h-6 fill-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Join Sunshine</h2>
            <p className="text-yellow-50 text-sm mt-1">Start your impact today.</p>
          </div>
        </div>

        <div className="p-8">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Aliyu Musa" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sunshine-500 transition" 
                  required 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="email" placeholder="aliyu@example.com" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sunshine-500 transition" required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="password" placeholder="Create a strong password" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sunshine-500 transition" required />
              </div>
            </div>

            <button type="submit" className="w-full bg-sunshine-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-sunshine-600 transition shadow-lg shadow-sunshine-500/20 flex items-center justify-center gap-2">
              Create Account <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">Already have an account? <Link to="/login" className="text-sunshine-600 font-bold hover:underline">Log In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;