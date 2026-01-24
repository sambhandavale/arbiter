"use client";

import React, { useState, useEffect } from 'react';
import { 
  History, 
  CloudLightning, 
  Search, 
  Scale, 
  Truck, 
  CheckCircle2
} from 'lucide-react';

const RoundTableDebate = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isConclusion, setIsConclusion] = useState(false);

  const agents = [
    { label: "Historian", icon: <History size={20} />, step: 0 },
    { label: "Weather", icon: <CloudLightning size={20} />, step: 1 },
    { label: "Logistics", icon: <Truck size={20} />, step: 2 },
    { label: "Skeptic", icon: <Search size={20} />, step: 3 },
    { label: "Confidence", icon: <Scale size={20} />, step: 4 }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        const next = (prev + 1) % (agents.length + 1);
        setIsConclusion(next === agents.length);
        return next;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [agents.length]);

  return (
    <div className="lg:col-span-5 flex justify-center py-10 relative">
      <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] flex items-center justify-center">
        
        {/* --- THE PHYSICAL TABLE SURFACE --- */}
        {/* Outer Rim */}
        <div className="absolute inset-0 rounded-full border border-white/5 bg-gradient-to-b from-white/5 to-transparent shadow-2xl"></div>
        
        {/* Inner Table Surface */}
        <div className="absolute inset-8 rounded-full border border-white/10 bg-[#0F0F0F] shadow-inner overflow-hidden">
          {/* Subtle Grid Pattern for "Tech Table" look */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
          
          {/* Active Agent "Light Ray" */}
          {!isConclusion && (
            <div 
              className="absolute top-1/2 left-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00]/40 to-transparent origin-left transition-all duration-700 ease-in-out"
              style={{ transform: `rotate(${(activeStep * 360 / agents.length) - 90}deg) translateX(20px)` }}
            ></div>
          )}
        </div>

        {/* --- CENTERPIECE (VERDICT NODE) --- */}
        <div className={`relative w-32 h-32 md:w-40 md:h-40 rounded-full flex flex-col items-center justify-center transition-all duration-1000 z-30 shadow-2xl
          ${isConclusion 
            ? 'bg-[#CCFF00] scale-110 shadow-[0_0_80px_rgba(204,255,0,0.4)]' 
            : 'bg-[#1A1A1A] border-2 border-white/10'}`}>
          
          {isConclusion ? (
            <div className="text-center p-4 animate-in zoom-in duration-500">
              <CheckCircle2 size={40} className="text-black mx-auto mb-1" />
              <span className="text-[10px] font-black text-black leading-none uppercase tracking-tighter">Consensus<br/>Reached</span>
            </div>
          ) : (
            <div className="text-center">
              <div className="flex gap-1 justify-center mb-2">
                <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              </div>
              <span className="text-[9px] font-black text-white/70 uppercase tracking-[0.2em]">Deliberating</span>
            </div>
          )}
        </div>

        {/* --- ORBITAL AGENTS (SEATED AT THE TABLE) --- */}
        {agents.map((agent, i) => {
          const angle = (i * 360) / agents.length;
          const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 130 : 180; 
          const isActive = activeStep === i;

          return (
            <div 
              key={i}
              className="absolute transition-all duration-700 z-40"
              style={{
                top: `calc(50% + ${radius * Math.sin((angle - 90) * (Math.PI / 180))}px)`,
                left: `calc(50% + ${radius * Math.cos((angle - 90) * (Math.PI / 180))}px)`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className={`flex flex-col items-center transition-all duration-500`}>
                {/* Agent "Chair/Podium" */}
                <div className={`relative w-14 h-14 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mb-3 border-2 transition-all duration-500
                  ${isActive 
                    ? 'bg-white border-[#CCFF00] text-black shadow-[0_0_30px_rgba(204,255,0,0.3)] scale-125' 
                    : 'bg-[#111111] border-white/10 text-white/80 opacity-60 scale-95'}`}>
                  
                  {agent.icon}

                  {/* Reflection/Glow on the table under the agent */}
                  {isActive && (
                    <div className="absolute -bottom-10 w-12 h-4 bg-[#CCFF00]/20 blur-xl rounded-full"></div>
                  )}
                </div>

                {/* Name Tag */}
                <div className={`px-2 py-0.5 rounded-md transition-all duration-500 ${isActive ? 'bg-[#CCFF00]/10' : ''}`}>
                   <span className={`text-[10px] font-black uppercase tracking-tighter transition-colors duration-500 
                    ${isActive ? 'text-[#CCFF00]' : 'text-white'}`}>
                    {agent.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* --- DECORATIVE ORBITAL RINGS --- */}
        <div className="absolute w-[105%] h-[105%] border border-white/5 rounded-full pointer-events-none"></div>
        <div className="absolute w-[120%] h-[120%] border border-white/[0.02] rounded-full pointer-events-none"></div>
      </div>
    </div>
  );
};

export default RoundTableDebate;