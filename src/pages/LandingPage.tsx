import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sun, 
  Globe, 
  Brain, 
  FlaskConical, 
  Users, 
  ArrowRight, 
  BarChart3,
  Play,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  MessageCircle
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleLogin = () => navigate('/login');
  const handleSignup = () => navigate('/signup');

  return (
    <div className="min-h-screen font-sans bg-white selection:bg-sunshine-100">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="bg-sunshine-500 p-2 rounded-xl shadow-lg shadow-sunshine-500/20">
              <Sun className="text-white w-6 h-6 fill-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900 leading-none">
                SUNSHINE
              </span>
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                ClimateEdu Platform
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 font-medium text-slate-600">
            <a href="#features" className="hover:text-sunshine-600 transition">Features</a>
            <a href="#mission" className="hover:text-sunshine-600 transition">Our Mission</a>
            <a href="#contact" className="hover:text-sunshine-600 transition">Contact</a>
          </div>

          {/* Call to Action */}
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLogin}
              className="hidden md:block text-slate-600 font-bold hover:text-ocean-900 transition"
            >
              Log In
            </button>
            <button 
              onClick={handleSignup}
              className="bg-ocean-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-ocean-800 transition shadow-lg hover:shadow-ocean-900/20 flex items-center gap-2"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-sunshine-100 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-ocean-50 rounded-full blur-3xl opacity-50 -translate-x-1/3 translate-y-1/4"></div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sunshine-50 border border-sunshine-100 text-sunshine-700 text-sm font-semibold mb-8 animate-fade-in shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunshine-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sunshine-500"></span>
            </span>
            New: Live Geolocation Tracking V2.0
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 leading-tight tracking-tight">
            Illuminating the path to a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunshine-500 to-orange-600">
              Sustainable Future.
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            The all-in-one platform combining NASA data, interactive simulations, and policy tools to turn climate anxiety into climate action.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleSignup}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-sunshine-500 text-white rounded-full text-lg font-bold transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-sunshine-500/30"
            >
              Start Learning Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={handleLogin}
              className="group px-8 py-4 text-slate-600 font-bold hover:text-ocean-900 transition flex items-center gap-2 bg-white border border-slate-200 rounded-full hover:border-ocean-900"
            >
              <Play className="w-4 h-4 fill-current group-hover:text-ocean-900" /> Watch Demo
            </button>
          </div>
        </div>
      </header>

      {/* --- SUPER APP FEATURES GRID --- */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Five Pillars of Climate Action</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We've aggregated the world's best climate tools into one professional dashboard.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Planetary Pulse</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Real-time vital signs of the earth using raw satellite data. Track CO2, Sea Level, and Global Temperature live.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <Brain className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Myth Buster</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Scientific rebuttals to common denial arguments. Toggle complexity from Basic to Advanced based on your audience.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <FlaskConical className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Education Lab</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Interactive WebGL simulations. Drag sliders to raise sea levels and see the impact on coastal cities in real-time.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Policy Simulator</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Take the seat of a policymaker. Adjust carbon taxes and energy mixes to try and hit the 1.5°C Paris Agreement target.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">Community Maps</h3>
              <p className="text-slate-600 text-sm leading-relaxed">See local climate opinions on a live map. Connect with action groups in Lagos, Kano, and Abuja directly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- MISSION SECTION --- */}
      <section id="mission" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="text-sunshine-600 font-bold uppercase tracking-widest text-sm mb-2 block">Our Mission</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Bridging the Gap Between Data and Action.</h2>
            <div className="space-y-6 text-lg text-slate-600">
              <p>
                Climate change is the defining challenge of our time, yet the data often feels distant and abstract. Sunshine was built to change that.
              </p>
              <p>
                By combining NASA-grade satellite telemetry with local community action tools, we are empowering a new generation of Nigerian students to understand global science and apply it to local solutions.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-ocean-900">10k+</span>
                <span className="text-sm text-slate-500 font-medium">Students Educated</span>
              </div>
              <div className="w-px h-12 bg-slate-200"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-ocean-900">36</span>
                <span className="text-sm text-slate-500 font-medium">States Covered</span>
              </div>
            </div>
          </div>
          {/* Abstract Visualization */}
          <div className="relative">
            <div className="absolute inset-0 bg-sunshine-500 blur-[100px] opacity-20 rounded-full"></div>
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] shadow-2xl relative">
               <div className="space-y-4">
                 <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                 <div className="h-4 bg-slate-200 rounded w-full"></div>
                 <div className="h-32 bg-ocean-100 rounded-xl w-full flex items-center justify-center text-ocean-300">
                   <BarChart3 className="w-12 h-12" />
                 </div>
                 <div className="flex gap-4">
                   <div className="h-12 w-12 rounded-full bg-sunshine-100"></div>
                   <div className="space-y-2 flex-1">
                     <div className="h-3 bg-slate-200 rounded w-full"></div>
                     <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA BANNER --- */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto bg-ocean-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
           <div className="relative z-10">
             <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to make an impact?</h2>
             <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Join thousands of students and researchers using Sunshine to understand and protect our planet.</p>
             <button 
               onClick={handleSignup}
               className="bg-sunshine-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-sunshine-600 transition shadow-xl shadow-sunshine-500/20"
             >
               Create Free Account
             </button>
           </div>
           <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[100px] opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-96 h-96 bg-sunshine-500 rounded-full blur-[100px] opacity-20 translate-x-1/2 translate-y-1/2"></div>
        </div>
      </section>

      {/* --- PROFESSIONAL FOOTER --- */}
      <footer id="contact" className="bg-white border-t border-slate-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            
            {/* Column 1: Brand */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-sunshine-500 p-1.5 rounded-lg">
                  <Sun className="text-white w-4 h-4 fill-white" />
                </div>
                <span className="font-bold text-slate-900 text-lg">SUNSHINE</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                A digital platform for climate education and action. Built with ❤️ in Nigeria.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-ocean-900 hover:text-white transition"><Twitter className="w-4 h-4"/></a>
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-ocean-900 hover:text-white transition"><Linkedin className="w-4 h-4"/></a>
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-ocean-900 hover:text-white transition"><Instagram className="w-4 h-4"/></a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-sunshine-600 transition">Planetary Pulse</a></li>
                <li><a href="#" className="hover:text-sunshine-600 transition">Myth Buster</a></li>
                <li><a href="#" className="hover:text-sunshine-600 transition">Education Lab</a></li>
                <li><a href="#" className="hover:text-sunshine-600 transition">Community Maps</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Info (UPDATED) */}
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-sunshine-500 shrink-0" />
                  <span>Northwest University,<br/>Kano, Nigeria.</span>
                </li>
                {/* Official Email */}
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-sunshine-500 shrink-0" />
                  <a href="mailto:info@sunshine.ng" className="hover:text-sunshine-600">info@sunshine.ng</a>
                </li>
                {/* Contact Phone */}
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-sunshine-500 shrink-0" />
                  <a href="tel:+2347046121336" className="hover:text-sunshine-600">+234 704 612 1336</a>
                </li>
                {/* WhatsApp */}
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-green-500 shrink-0" />
                  <a href="https://wa.me/2349012986034" className="hover:text-green-600 font-medium">+234 901 298 6034</a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Stay Updated</h4>
              <p className="text-slate-500 text-sm mb-4">Get the latest climate alerts directly to your inbox.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email address" className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-sunshine-500" />
                <button className="bg-ocean-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-ocean-800 transition">
                  Join
                </button>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>© 2026 Sunshine Platform. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-600">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;