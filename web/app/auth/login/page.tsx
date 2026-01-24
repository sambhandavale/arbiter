// "use client"

// import React from 'react';
// import { 
//   ShieldAlert, 
//   Mail, 
//   Lock, 
//   ArrowRight, 
//   Github, 
//   Globe,
//   History,
//   CloudLightning,
//   Truck,
//   Search,
//   Scale,
//   AppleIcon,
//   Chrome
// } from 'lucide-react';

// const LoginPage = () => {
//   return (
//     <div className="min-h-screen GoogleSans bg-[#F8F9FA] text-[#1A1A1A] flex items-center justify-center p-0 md:p-6 font-sans selection:bg-[#CCFF00] selection:text-black">
//       {/* Main Container */}
//       <div className="w-full max-w-[1200px] h-full md:h-[800px] bg-white md:border md:border-gray-200 md:rounded-[40px] flex flex-col md:flex-row overflow-hidden shadow-xl relative">
        
//         {/* LEFT SIDE: AUTHENTICATION FORM */}
//         <div className="w-full md:w-[45%] p-8 md:p-16 flex flex-col justify-center relative overflow-hidden bg-white">
//           <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
          
//           <div className="relative z-10">
//             {/* Logo */}
//             <div className="flex items-center gap-2 mb-12">
//               <div className="bg-black p-1.5 rounded-lg">
//                 <ShieldAlert size={20} className="text-[#CCFF00]" />
//               </div>
//               <span className="text-xl font-black tracking-tighter uppercase italic text-black">ARBITER</span>
//             </div>

//             <div className="mb-10">
//               <h2 className="text-4xl font-black tracking-tighter uppercase mb-2 text-black">Welcome <span className="text-gray-300">Back</span></h2>
//               <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Enter credentials to initialize session.</p>
//             </div>

//             <form className="space-y-6">
//               <div className="space-y-2">
//                 <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
//                 <div className="relative group">
//                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
//                   <input 
//                     type="email" 
//                     placeholder="operator@arbiter.ai"
//                     className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-12 py-4 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex justify-between items-end px-1">
//                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Password</label>
//                   {/* <a href="#" className="text-[10px] font-black uppercase tracking-widest text-black hover:text-[#CCFF00] transition-colors underline underline-offset-4">Forgot?</a> */}
//                 </div>
//                 <div className="relative group">
//                   <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
//                   <input 
//                     type="password" 
//                     placeholder="••••••••"
//                     className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-12 py-4 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
//                   />
//                 </div>
//               </div>

//               <button className="w-full bg-[#CCFF00] text-black font-black py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all shadow-lg uppercase tracking-tighter text-lg">
//                 Initialize Session <ArrowRight size={20} />
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="relative my-10">
//               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
//               <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest"><span className="bg-white px-4 text-gray-300">Third Party Identity</span></div>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <SocialButton icon={<Chrome size={20} />} label="Google" />
//               <SocialButton icon={<AppleIcon />} label="Apple" />
//             </div>

//             <p className="mt-8 text-center text-[10px] font-black uppercase tracking-widest text-gray-300">
//               New node? <a href="/auth/register" className="text-black transition-colors underline underline-offset-4">Register Now</a>
//             </p>
//           </div>
//         </div>

//         {/* RIGHT SIDE: ADVERSARIAL PREVIEW (LIGHT GRADIENT) */}
//         <div className="hidden md:flex w-[55%] bg-gradient-to-br from-[#F0F2F5] to-white relative items-center justify-center p-12 overflow-hidden border-l border-gray-100">
//           {/* Ambient Glows - Adjusted for Light Mode */}
//           <div className="absolute top-1/4 -right-20 w-80 h-80 bg-[#CCFF00] opacity-[0.2] blur-[100px] rounded-full"></div>
//           <div className="absolute bottom-0 -left-20 w-80 h-80 bg-blue-400 opacity-[0.1] blur-[100px] rounded-full"></div>

//           <div className="relative w-full h-full flex flex-col items-center justify-center">
//             {/* Visual Header */}
//             <div className="absolute top-0 left-0">
//               <h3 className="text-3xl font-black tracking-tighter uppercase leading-none mb-2 text-black">
//                 Live Adversarial <br />
//                 <span className="text-gray-300">Environment</span>
//               </h3>
//               <p className="text-[10px] font-black uppercase tracking-widest text-black bg-[#CCFF00] inline-block px-2 py-0.5 rounded">Status: Agents Active & Debating</p>
//             </div>

//             {/* Static Round Table Preview */}
//             <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
//               <div className="absolute inset-0 border border-gray-200 rounded-full animate-[spin_20s_linear_infinite]"></div>
//               <div className="absolute inset-8 border border-gray-300 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              
//               {/* Center verdict node */}
//               <div className="w-24 h-24 bg-white border border-gray-200 rounded-full flex flex-col items-center justify-center shadow-xl z-20">
//                 <div className="flex gap-1 mb-1">
//                   <span className="w-1 h-1 bg-black rounded-full animate-bounce"></span>
//                   <span className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.2s]"></span>
//                   <span className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.4s]"></span>
//                 </div>
//                 <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Debating</span>
//               </div>

//               {/* Orbital Agents */}
//               <OrbitalNode icon={<History />} label="Historian" angle={0} active={false} />
//               <OrbitalNode icon={<CloudLightning />} label="Weather" angle={72} active={false} />
//               <OrbitalNode icon={<Truck />} label="Logistics" angle={144} active={true} />
//               <OrbitalNode icon={<Search />} label="Skeptic" angle={216} active={false} />
//               <OrbitalNode icon={<Scale />} label="Arbitrator" angle={288} active={false} />
//             </div>

//             {/* Debate Transcript Snippet */}
//             <div className="absolute bottom-0 right-0 w-full max-w-[340px] bg-white border border-gray-200 p-5 rounded-3xl shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
//                <div className="flex items-center gap-2 mb-3">
//                  <div className="p-1.5 bg-black rounded-lg"><Truck size={14} className="text-[#CCFF00]" /></div>
//                  <span className="text-[10px] font-black uppercase tracking-widest text-black">Logistics Agent</span>
//                </div>
//                <p className="text-xs text-gray-600 leading-relaxed italic">
//                  "Infrastructural Risk Detected: Ground freight labor shortage in the destination hub increases lead time by 15%."
//                </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const SocialButton = ({ icon, label }: any) => (
//   <button className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-2xl py-4 hover:border-black transition-all group">
//     <span className="text-gray-400 group-hover:text-black transition-colors">{icon}</span>
//     <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black">{label}</span>
//   </button>
// );

// const OrbitalNode = ({ icon, label, angle, active }: any) => {
//   const radius = 160;
//   const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius;
//   const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius;

//   return (
//     <div 
//       className="absolute flex flex-col items-center transition-all duration-700"
//       style={{ transform: `translate(${x}px, ${y}px)` }}
//     >
//       <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-500 shadow-sm
//         ${active ? 'bg-black border-black text-[#CCFF00] scale-125 shadow-lg' : 'bg-white border-gray-200 text-gray-300'}`}>
//         {React.cloneElement(icon, { size: 18 })}
//       </div>
//       <span className={`mt-2 text-[8px] font-black uppercase tracking-tighter ${active ? 'text-black underline decoration-[#CCFF00] decoration-2' : 'text-gray-300'}`}>
//         {label}
//       </span>
//     </div>
//   );
// };

// export default LoginPage;

"use client"

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
// Ensure your firebase config is exported from this path
import { auth } from '@/lib/firebase';
import { getIdToken, signInWithEmailAndPassword } from 'firebase/auth';
import {
  AppleIcon,
  ArrowRight,
  Chrome,
  CloudLightning,
  History,
  Lock,
  Mail,
  Scale,
  Search,
  ShieldAlert,
  Truck
} from 'lucide-react';

const LoginPage = () => {
  const router = useRouter();

  // --- LOGIC ADDITION START ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Authenticate with Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // 2. Get the JWT Token
      const token = await getIdToken(userCredential.user);

      // 3. Notify your FastAPI Backend to log the session
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Redirect to your terminal/dashboard
        router.push('/dashboard'); 
      } else {
        const data = await response.json();
        setError(data.detail || "Failed to initialize backend session.");
      }
    } catch (err: any) {
      // Handle Firebase specific errors (wrong password, user not found, etc.)
      setError("Invalid credentials or unauthorized node.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  // --- LOGIC ADDITION END ---

  return (
    <div className="min-h-screen GoogleSans bg-[#F8F9FA] text-[#1A1A1A] flex items-center justify-center p-0 md:p-6 font-sans selection:bg-[#CCFF00] selection:text-black">
      {/* Main Container */}
      <div className="w-full max-w-[1200px] h-full md:h-[800px] bg-white md:border md:border-gray-200 md:rounded-[40px] flex flex-col md:flex-row overflow-hidden shadow-xl relative">
        
        {/* LEFT SIDE: AUTHENTICATION FORM */}
        <div className="w-full md:w-[45%] p-8 md:p-16 flex flex-col justify-center relative overflow-hidden bg-white">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-12">
              <div className="bg-black p-1.5 rounded-lg">
                <ShieldAlert size={20} className="text-[#CCFF00]" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase italic text-black">ARBITER</span>
            </div>

            <div className="mb-10">
              <h2 className="text-4xl font-black tracking-tighter uppercase mb-2 text-black">Welcome <span className="text-gray-300">Back</span></h2>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Enter credentials to initialize session.</p>
              {/* Added error display */}
              {error && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-tighter">{error}</p>}
            </div>

            {/* Added onSubmit handler */}
            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operator@arbiter.ai"
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-12 py-4 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-end px-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Password</label>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" size={18} />
                  <input 
                    required
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-12 py-4 text-black focus:outline-none focus:border-black focus:bg-white transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#CCFF00] text-black font-black py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all shadow-lg uppercase tracking-tighter text-lg disabled:opacity-50"
              >
                {loading ? "Initializing..." : "Initialize Session"} <ArrowRight size={20} />
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest"><span className="bg-white px-4 text-gray-300">Third Party Identity</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SocialButton icon={<Chrome size={20} />} label="Google" />
              <SocialButton icon={<AppleIcon size={20} />} label="Apple" />
            </div>

            <p className="mt-8 text-center text-[10px] font-black uppercase tracking-widest text-gray-300">
              New node? <a href="/auth/register" className="text-black transition-colors underline underline-offset-4">Register Now</a>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: ADVERSARIAL PREVIEW (LIGHT GRADIENT) */}
        <div className="hidden md:flex w-[55%] bg-gradient-to-br from-[#F0F2F5] to-white relative items-center justify-center p-12 overflow-hidden border-l border-gray-100">
          {/* Ambient Glows - Adjusted for Light Mode */}
          <div className="absolute top-1/4 -right-20 w-80 h-80 bg-[#CCFF00] opacity-[0.2] blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 -left-20 w-80 h-80 bg-blue-400 opacity-[0.1] blur-[100px] rounded-full"></div>

          <div className="relative w-full h-full flex flex-col items-center justify-center">
            {/* Visual Header */}
            <div className="absolute top-0 left-0">
              <h3 className="text-3xl font-black tracking-tighter uppercase leading-none mb-2 text-black">
                Live Adversarial <br />
                <span className="text-gray-300">Environment</span>
              </h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-black bg-[#CCFF00] inline-block px-2 py-0.5 rounded">Status: Agents Active & Debating</p>
            </div>

            {/* Static Round Table Preview */}
            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 border border-gray-200 rounded-full animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-8 border border-gray-300 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              
              {/* Center verdict node */}
              <div className="w-24 h-24 bg-white border border-gray-200 rounded-full flex flex-col items-center justify-center shadow-xl z-20">
                <div className="flex gap-1 mb-1">
                  <span className="w-1 h-1 bg-black rounded-full animate-bounce"></span>
                  <span className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">Debating</span>
              </div>

              {/* Orbital Agents */}
              <OrbitalNode icon={<History />} label="Historian" angle={0} active={false} />
              <OrbitalNode icon={<CloudLightning />} label="Weather" angle={72} active={false} />
              <OrbitalNode icon={<Truck />} label="Logistics" angle={144} active={true} />
              <OrbitalNode icon={<Search />} label="Skeptic" angle={216} active={false} />
              <OrbitalNode icon={<Scale />} label="Arbitrator" angle={288} active={false} />
            </div>

            {/* Debate Transcript Snippet */}
            <div className="absolute bottom-0 right-0 w-full max-w-[340px] bg-white border border-gray-200 p-5 rounded-3xl shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
               <div className="flex items-center gap-2 mb-3">
                 <div className="p-1.5 bg-black rounded-lg"><Truck size={14} className="text-[#CCFF00]" /></div>
                 <span className="text-[10px] font-black uppercase tracking-widest text-black">Logistics Agent</span>
               </div>
               <p className="text-xs text-gray-600 leading-relaxed italic">
                 "Infrastructural Risk Detected: Ground freight labor shortage in the destination hub increases lead time by 15%."
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SocialButton = ({ icon, label }: any) => (
  <button className="flex items-center justify-center gap-3 bg-white border border-gray-200 rounded-2xl py-4 hover:border-black transition-all group w-full">
    <span className="text-gray-400 group-hover:text-black transition-colors">{icon}</span>
    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black">{label}</span>
  </button>
);

const OrbitalNode = ({ icon, label, angle, active }: any) => {
  const radius = 160;
  const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius;
  const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius;

  return (
    <div 
      className="absolute flex flex-col items-center transition-all duration-700"
      style={{ transform: `translate(${x}px, ${y}px)` }}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-500 shadow-sm
        ${active ? 'bg-black border-black text-[#CCFF00] scale-125 shadow-lg' : 'bg-white border-gray-200 text-gray-300'}`}>
        {React.cloneElement(icon, { size: 18 })}
      </div>
      <span className={`mt-2 text-[8px] font-black uppercase tracking-tighter ${active ? 'text-black underline decoration-[#CCFF00] decoration-2' : 'text-gray-300'}`}>
        {label}
      </span>
    </div>
  );
};

export default LoginPage;