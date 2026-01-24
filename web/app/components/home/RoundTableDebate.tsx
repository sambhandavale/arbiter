"use client";

import React, { useState, useEffect } from 'react';
import { 
  History, 
  CloudLightning, 
  Search, 
  Scale, 
  Terminal, 
  Truck, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

const RoundTableDebate = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isConclusion, setIsConclusion] = useState(false);
  const [clashPulse, setClashPulse] = useState(false);

  const agents = [
    { label: "Historian", icon: <History size={20} />, id: 0 },
    { label: "Weather", icon: <CloudLightning size={20} />, id: 1 },
    { label: "Logistics", icon: <Truck size={20} />, id: 2 },
    { label: "Skeptic", icon: <Search size={20} />, id: 3 },
    { label: "Arbitrator", icon: <Scale size={20} />, id: 4 }
  ];

  const debateSteps = [
    {
      agentId: 0,
      agentName: "Historian",
      message: "Initial analysis shows 92% reliability based on the last 24 months of fulfillment.",
      status: "Analyzing History...",
    },
    {
      agentId: 1,
      agentName: "Weather",
      message: "OBJECTION: Incoming storm surge at Port of Ningbo. 72-hour delay expected for all outbound vessels.",
      status: "Environmental Conflict!",
    },
    {
      agentId: 3,
      agentName: "Skeptic",
      message: "Flags raised: Supplier internal logs show a 40% material shortage. 14 days is mathematically impossible.",
      status: "Integrity Check",
    },
    {
      agentId: 2,
      agentName: "Logistics",
      message: "Ground freight labor shortage in the destination hub increases lead time by another 15%.",
      status: "Infrastructural Risk",
    },
    {
      agentId: 4,
      agentName: "Arbitrator",
      message: "Synthesizing adversarial inputs... Contradictions resolved. Generating risk-adjusted verdict.",
      status: "Finalizing Consensus",
    }
  ];

  // This sequence simulates the 'intertwining' jumps across the table
  const adversarialSequence = [0, 1, 3, 2, 4];

  useEffect(() => {
    let currentIndex = 0;
    
    const timer = setInterval(() => {
      setClashPulse(true);
      setTimeout(() => setClashPulse(false), 300); // Brief flash on transition

      if (currentIndex < adversarialSequence.length) {
        setActiveStep(adversarialSequence[currentIndex]);
        setIsConclusion(false);
        currentIndex++;
      } else {
        setIsConclusion(true);
        setActiveStep(4); // Arbitrator
        currentIndex = 0; // Reset for demo loop
      }
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-24">
      <div className={`bg-[#0A0A0A] rounded-[40px] md:rounded-[60px] p-6 md:p-16 border transition-colors duration-300 ${clashPulse ? 'border-[#CCFF00]/40' : 'border-gray-800'} relative overflow-hidden min-h-[700px] flex flex-col justify-center`}>
        
        {/* Background Pulse Animation */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${isConclusion ? 'opacity-20' : 'opacity-10'}`}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#CCFF00] rounded-full animate-pulse"></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: THE NON-LINEAR ROUND TABLE */}
          <div className="lg:col-span-5 flex justify-center py-10 relative">
            <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] flex items-center justify-center">
              
              {/* Outer Rim */}
              <div className="absolute inset-0 rounded-full border border-white/5 bg-gradient-to-b from-white/5 to-transparent shadow-2xl"></div>
              
              {/* Table Surface */}
              <div className="absolute inset-8 rounded-full border border-white/10 bg-[#0F0F0F] shadow-inner overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
                
                {/* Attention Beam: Now snaps/zips to the active speaker */}
                {!isConclusion && (
                  <div 
                    className="absolute top-1/2 left-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CCFF00] to-transparent origin-left transition-all duration-500 ease-[cubic-bezier(0.68,-0.55,0.27,1.55)]"
                    style={{ transform: `rotate(${(activeStep * 360 / agents.length) - 90}deg) translateX(20px)` }}
                  ></div>
                )}
              </div>

              {/* CENTERPIECE */}
              <div className={`relative w-32 h-32 md:w-44 md:h-44 rounded-full flex flex-col items-center justify-center transition-all duration-1000 z-30 shadow-2xl
                ${isConclusion ? 'bg-[#CCFF00] scale-110 shadow-[0_0_80px_rgba(204,255,0,0.5)]' : 'bg-[#1A1A1A] border-2 border-white/10'}`}>
                {isConclusion ? (
                  <div className="text-center p-4 animate-in zoom-in duration-500">
                    <CheckCircle2 size={40} className="text-black mx-auto mb-2" />
                    <span className="text-[10px] font-black text-black leading-tight uppercase tracking-tighter">Consensus<br/>Reached</span>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="flex gap-1 justify-center mb-2">
                      <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    </div>
                    <span className="text-[8px] font-bold text-white uppercase tracking-widest">Contradiction Found</span>
                  </div>
                )}
              </div>

              {/* SEATED AGENTS */}
              {agents.map((agent, i) => {
                const angle = (i * 360) / agents.length;
                const radius = 180;
                const isActive = activeStep === i && !isConclusion;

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
                    <div className="flex flex-col items-center">
                      <div className={`relative w-14 h-14 md:w-18 md:h-18 rounded-2xl flex items-center justify-center mb-3 border-2 transition-all duration-500
                        ${isActive 
                          ? 'bg-white border-[#CCFF00] text-black shadow-[0_0_40px_rgba(204,255,0,0.4)] scale-125 opacity-100' 
                          : 'bg-[#111111] border-white/10 text-white opacity-80 scale-95'}`}>
                        {agent.icon}
                        {isActive && <div className="absolute -bottom-10 w-12 h-4 bg-[#CCFF00]/30 blur-xl rounded-full animate-pulse"></div>}
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-tighter transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/20'}`}>
                        {agent.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: THE ADVERSARIAL TRANSCRIPT */}
          <div className="lg:col-span-7 space-y-4">
            {!isConclusion ? (
              <>
                <div className="flex items-center gap-2 mb-6 text-[#CCFF00]">
                  <Terminal size={18} />
                  <span className="font-mono text-xs uppercase tracking-[0.3em]">Adversarial Reasoning Stream</span>
                </div>
                {debateSteps.map((step, index) => {
                   const stepIsActive = activeStep === step.agentId;
                   return (
                    <div 
                      key={index}
                      className={`group p-5 rounded-[24px] border-l-4 transition-all duration-500 transform
                        ${stepIsActive 
                          ? `bg-white/[0.08] border-[#CCFF00] backdrop-blur-md translate-x-4 opacity-100 shadow-[0_0_20px_rgba(204,255,0,0.1)]` 
                          : 'bg-white/[0.08] border-white/5 opacity-80 scale-95 -translate-x-2'}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                          <span className={`font-black text-[10px] uppercase tracking-widest ${stepIsActive ? 'text-[#CCFF00]' : 'text-white/40'}`}>
                            {step.agentName} <span className="mx-2 text-white/10">—</span> {step.status}
                          </span>
                      </div>
                      <p className={`text-base leading-relaxed ${stepIsActive ? 'text-white font-semibold' : 'text-white/40'}`}>
                        "{step.message}"
                      </p>
                    </div>
                   )
                })}
              </>
            ) : (
              <div className="bg-[#CCFF00] p-8 rounded-[32px] text-black animate-in fade-in zoom-in duration-700">
                <div className="flex items-center gap-2 mb-4 font-black uppercase tracking-[0.2em] text-sm">
                  <AlertCircle size={20} /> Verdict Report: #AR-2026
                </div>
                <h3 className="text-3xl font-black tracking-tighter mb-4 leading-none uppercase">Consensus Reached</h3>
                <p className="text-lg font-medium mb-6 leading-tight">
                  Disagreements between Meteorologist and Skeptic have been resolved. Adjusted confidence: <span className="underline decoration-4 underline-offset-4 font-black">64.2%</span>. 
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-black/10 p-5 rounded-2xl border border-black/5">
                    <p className="text-[10px] font-bold uppercase opacity-60">Success Prob.</p>
                    <p className="text-3xl font-black italic">64.2%</p>
                  </div>
                  <div className="bg-black/10 p-5 rounded-2xl border border-black/5">
                    <p className="text-[10px] font-bold uppercase opacity-60">Risk Mitigation</p>
                    <p className="text-3xl font-black italic">PLAN B</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Deploy Button */}
        <div className={`mt-12 text-center transition-all duration-1000 ${isConclusion ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
            <button className="px-12 py-5 bg-white text-black rounded-full font-black text-lg hover:scale-105 transition shadow-[0_0_40px_rgba(255,255,255,0.2)] uppercase">
                Execute Risk Mitigation
            </button>
        </div>
      </div>
    </section>
  );
};

export default RoundTableDebate;