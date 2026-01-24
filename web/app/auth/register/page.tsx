"use client"

import React from 'react';
import { 
  ShieldAlert, 
  Mail, 
  Lock, 
  User,
  Building2,
  ArrowRight, 
  History,
  CloudLightning,
  Truck,
  Search,
  Scale,
  Chrome
} from 'lucide-react';

const RegisterPage = () => {
  return (
    <div className="min-h-screen GoogleSans bg-[#F8F9FA] text-[#1A1A1A] flex items-center justify-center p-0 md:p-6 font-sans selection:bg-[#CCFF00] selection:text-black">
      {/* Main Container */}
      <div className="w-full max-w-[1200px] h-full md:h-[800px] bg-white md:border md:border-gray-200 md:rounded-[40px] flex flex-col md:flex-row overflow-hidden shadow-xl relative">
        
        {/* LEFT SIDE: NODE INITIALIZATION FORM */}
        <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center relative overflow-hidden bg-white">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-black p-1.5 rounded-lg">
                <ShieldAlert size={20} className="text-[#CCFF00]" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase italic text-black">ARBITER</span>
            </div>

            <div className="mb-8">
              <h2 className="text-4xl font-black tracking-tighter uppercase mb-2 text-black">Request <span className="text-gray-300">Access</span></h2>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Initialize your operator node on the network.</p>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={16} />
                    <input 
                      type="text" 
                      placeholder="J. Doe"
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-11 py-3.5 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Organization</label>
                  <div className="relative group">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={16} />
                    <input 
                      type="text" 
                      placeholder="Logistics Hub"
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-11 py-3.5 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={16} />
                  <input 
                    type="email" 
                    placeholder="operator@arbiter.ai"
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-11 py-3.5 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Access Key (Password)</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={16} />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-11 py-3.5 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button className="w-full bg-[#CCFF00] text-black font-black py-4.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all shadow-lg uppercase tracking-tighter text-lg">
                  Initialize Node <ArrowRight size={20} />
                </button>
              </div>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest"><span className="bg-white px-4 text-gray-300">Fast Registration</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SocialButton icon={<Chrome size={18} />} label="Google" />
              <SocialButton icon={<AppleIconSvg />} label="Apple" />
            </div>

            <p className="mt-8 text-center text-[10px] font-black uppercase tracking-widest text-gray-300">
              Already have a node? <a href="/auth/login" className="text-black transition-colors underline underline-offset-4">Login to Terminal</a>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: SYSTEM PREVIEW */}
        <div className="hidden md:flex w-[55%] bg-gradient-to-br from-[#F0F2F5] to-white relative items-center justify-center p-12 overflow-hidden border-l border-gray-100">
          <div className="absolute top-1/4 -right-20 w-80 h-80 bg-[#CCFF00] opacity-[0.2] blur-[100px] rounded-full"></div>
          
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            <div className="absolute top-0 left-0">
              <h3 className="text-3xl font-black tracking-tighter uppercase leading-none mb-2 text-black">
                Conflict <br />
                <span className="text-gray-300">Resolution</span>
              </h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-black bg-[#CCFF00] inline-block px-2 py-0.5 rounded">Mode: Multi-Agent Consensus</p>
            </div>

            {/* Orbital Animation (Slower for register page vibe) */}
            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 border border-gray-200 rounded-full animate-[spin_40s_linear_infinite]"></div>
              <div className="w-24 h-24 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-xl z-20">
                 <Scale size={32} className="text-gray-200" />
              </div>

              <OrbitalNode icon={<History />} label="History" angle={0} active={false} />
              <OrbitalNode icon={<CloudLightning />} label="Weather" angle={72} active={true} />
              <OrbitalNode icon={<Truck />} label="Logistics" angle={144} active={false} />
              <OrbitalNode icon={<Search />} label="Skeptic" angle={216} active={false} />
              <OrbitalNode icon={<Scale />} label="Arbiter" angle={288} active={false} />
            </div>

            {/* Small informative card */}
            <div className="absolute bottom-0 left-0 bg-black text-white p-6 rounded-3xl shadow-2xl max-w-[280px]">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#CCFF00] mb-2">Network Security</p>
              <p className="text-xs text-white/70 leading-relaxed italic">
                "Each operator node is verified through our adversarial protocol to ensure the highest integrity of supply chain data."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AppleIconSvg = () => (
  <svg width="18" height="18" viewBox="0 0 256 315" fill="currentColor">
    <path d="M213.803 167.03c.442 47.58 41.74 63.413 42.147 63.615-.35 1.116-6.599 22.563-21.757 44.716-13.104 19.153-26.705 38.235-48.13 38.63-21.05.388-27.82-12.483-51.888-12.483-24.067 0-31.547 12.095-51.89 12.87-20.735.775-35.926-20.7-49.098-39.792C6.417 235.632-11.455 160.84 6.75 129.28c9.043-15.631 25.163-25.534 42.758-25.79 13.303-.256 25.877 8.955 33.995 8.955 8.12 0 23.32-11.095 39.267-9.453 6.678.279 25.41 2.686 37.445 20.307-1.001.615-22.41 13.064-22.15 39.231zM155.105 56.401c10.515-12.73 17.595-30.419 15.657-48.107-15.195.612-33.585 10.113-44.47 22.845-9.764 11.36-18.303 29.501-16.035 46.541 16.978 1.312 34.333-8.55 44.848-21.279z"/>
  </svg>
);

const SocialButton = ({ icon, label }: any) => (
  <button className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-2xl py-3.5 hover:border-black transition-all group">
    <span className="text-gray-400 group-hover:text-black transition-colors">{icon}</span>
    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black">{label}</span>
  </button>
);

const OrbitalNode = ({ icon, label, angle, active }: any) => {
  const radius = 160;
  const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius;
  const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius;

  return (
    <div className="absolute flex flex-col items-center" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-500 shadow-sm
        ${active ? 'bg-black border-black text-[#CCFF00] scale-125 shadow-lg' : 'bg-white border-gray-200 text-gray-300'}`}>
        {React.cloneElement(icon, { size: 16 })}
      </div>
      <span className={`mt-2 text-[7px] font-black uppercase tracking-tighter ${active ? 'text-black underline decoration-[#CCFF00] decoration-2' : 'text-gray-300'}`}>{label}</span>
    </div>
  );
};

export default RegisterPage;