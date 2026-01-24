"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  History, CloudLightning, Truck, Search, Scale, 
  ShieldAlert, ArrowRight, Zap, Database, Globe,
  ExternalLink, AlertCircle, CheckCircle2, RefreshCw
} from 'lucide-react';

// --- Types & Configuration ---
type Agent = { id: string; name: string; icon: React.ReactNode; angle: number; color: string; };

const agents: Agent[] = [
  { id: 'hist', name: 'Historian', icon: <History size={24}/>, angle: 0, color: '#3B82F6' },
  { id: 'met', name: 'Meteorologist', icon: <CloudLightning size={24}/>, angle: 72, color: '#F59E0B' },
  { id: 'log', name: 'Logistics', icon: <Truck size={24}/>, angle: 144, color: '#10B981' },
  { id: 'skep', name: 'Skeptic', icon: <Search size={24}/>, angle: 216, color: '#EF4444' },
  { id: 'conf', name: 'Arbiter', icon: <Scale size={24}/>, angle: 288, color: '#CCFF00' },
];

const debateScript = [
  { agentId: 'hist', text: "Baseline reliability is 92%. I see no reason for delay based on past performance.", source: "Historical fulfillment logs 2023-2025" },
  { agentId: 'met', text: "OBJECTION! Satellite data confirms a storm surge forming on Route A. Expect a 72-hour standstill.", source: "NOAA Live Marine Telemetry" },
  { agentId: 'skep', text: "Wait—internal logs show their inventory is actually 20% lower than claimed. They are over-promising.", source: "ERP Inventory Snapshot #AR-99" },
  { agentId: 'log', text: "And Port of Ningbo congestion increased by 15%. 14 days is mathematically impossible.", source: "Global Port Congestion Index" },
  { agentId: 'conf', text: "Consensus reached. Risk-adjusted confidence: 64.2%. Deploy Plan B.", source: "ARBITER Reasoning Engine" }
];

export default function AdversarialArena() {
  const [phase, setPhase] = useState<'prompt' | 'entry' | 'debate' | 'report'>('prompt');
  const [prompt, setPrompt] = useState("");
  const [arrivedAgents, setArrivedAgents] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  const startAnalysis = () => {
    if (!prompt.trim()) return;
    setPhase('entry');
    
    // Animate agent entries one by one
    agents.forEach((agent, i) => {
      setTimeout(() => {
        setArrivedAgents(prev => [...prev, agent.id]);
        if (i === agents.length - 1) setTimeout(() => setPhase('debate'), 800);
      }, i * 400);
    });

    // Handle the debate sequence and eventual transition to report
    setTimeout(() => {
      let step = 0;
      const interval = setInterval(() => {
        if (step < debateScript.length - 1) {
          setActiveStep(prev => prev + 1);
          step++;
        } else {
          clearInterval(interval);
          setTimeout(() => setPhase('report'), 2500);
        }
      }, 4000);
    }, agents.length * 400 + 1000);
  };

  return (
    <div className="min-h-screen GoogleSans bg-[#FDFDFD] text-black font-sans overflow-x-hidden flex items-center justify-center p-4 selection:bg-[#CCFF00]">
      <AnimatePresence mode="wait">
        
        {/* PHASE 1: MINIMALIST INTAKE */}
        {phase === 'prompt' && (
          <motion.div key="prompt" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -100 }} className="w-full max-w-2xl text-center">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-[#CCFF00] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <Zap size={10} fill="currentColor" /> System Online
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">
                Challenge The <br /><span className="text-gray-300">Commitment.</span>
              </h1>
            </div>
            <div className="relative bg-white border-2 border-black rounded-[32px] p-2 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center">
              <textarea 
                className="flex-1 bg-transparent px-6 py-4 text-xl font-bold focus:outline-none resize-none h-20 placeholder:text-gray-200"
                placeholder="Supplier A says they will deliver..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button onClick={startAnalysis} className="bg-[#CCFF00] border-2 border-black p-5 rounded-2xl hover:bg-black hover:text-white transition-all group">
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="mt-12 flex justify-center gap-12 text-gray-300">
               <div className="flex flex-col items-center gap-1"><Database size={20}/><span className="text-[8px] font-black uppercase tracking-widest">Grounding</span></div>
               <div className="flex flex-col items-center gap-1"><Globe size={20}/><span className="text-[8px] font-black uppercase tracking-widest">Global Telemetry</span></div>
               <div className="flex flex-col items-center gap-1"><Scale size={20}/><span className="text-[8px] font-black uppercase tracking-widest">Adversarial Logic</span></div>
            </div>
          </motion.div>
        )}

        {/* PHASE 2: ARENA (Round Table) */}
        {(phase === 'entry' || phase === 'debate') && (
          <motion.div key="arena" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="relative w-full max-w-5xl h-screen flex items-center justify-center pt-20">
            <motion.div className="relative w-full aspect-square max-w-[450px] md:max-w-[550px] bg-white border-4 border-black rounded-full shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)] flex items-center justify-center">
              <div className="absolute inset-4 border-2 border-dashed border-gray-100 rounded-full" />
              <div className="text-center p-4 max-w-[200px] z-10">
                <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest mb-1 italic">Analyzing Claim</p>
                <p className="text-xs font-bold italic text-black/40 truncate">"{prompt}"</p>
              </div>
              {agents.map((agent) => (
                <AgentSeat 
                  key={agent.id} 
                  agent={agent} 
                  arrived={arrivedAgents.includes(agent.id)} 
                  isSpeaker={phase === 'debate' && debateScript[activeStep].agentId === agent.id}
                  speechText={phase === 'debate' && debateScript[activeStep].agentId === agent.id ? debateScript[activeStep].text : null}
                />
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 3: THE REPORT */}
        {phase === 'report' && (
          <motion.div key="report" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-5xl py-20 px-2">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b-2 border-black pb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-black p-2 rounded-lg text-[#CCFF00]"><ShieldAlert size={20} /></div>
                  <span className="font-black uppercase tracking-widest text-xs italic">Adversarial Report #AR-2026</span>
                </div>
                <h1 className="text-6xl font-black tracking-tighter uppercase italic leading-none">Consensus <br /> <span className="text-gray-300">Resolved.</span></h1>
              </div>
              <div className="bg-[#CCFF00] border-2 border-black p-6 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center min-w-[200px]">
                <p className="text-[10px] font-black uppercase tracking-widest mb-1">Risk Adjusted Score</p>
                <p className="text-5xl font-black italic tracking-tighter">64.2%</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {debateScript.map((finding, idx) => (
                <motion.div 
                  key={idx} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                  className="bg-white border-2 border-gray-100 p-8 rounded-[40px] hover:border-black transition-all group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-[#CCFF00] transition-colors">
                      {agents.find(a => a.id === finding.agentId)?.icon}
                    </div>
                    <span className="font-black uppercase tracking-widest text-xs italic">{agents.find(a => a.id === finding.agentId)?.name} Assertion</span>
                  </div>
                  <p className="text-xl font-bold italic mb-8 leading-snug">"{finding.text}"</p>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400">
                    <Database size={12} /> Data Source: <span className="text-black underline underline-offset-2">{finding.source}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4">
               <button onClick={() => window.location.reload()} className="flex-1 bg-black text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-[#CCFF00] hover:text-black transition-all flex items-center justify-center gap-2">
                 Initialize New Test <RefreshCw size={18} />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Dynamic Agent Component with Clipping Protection ---
function AgentSeat({ agent, arrived, isSpeaker, speechText }: any) {
  const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 160 : 220;
  const x = Math.cos((agent.angle - 90) * (Math.PI / 180)) * radius;
  const y = Math.sin((agent.angle - 90) * (Math.PI / 180)) * radius;

  // Clipping protection: Detect if agent is in the top arc (approx 300deg to 60deg)
  const isTopAgent = agent.angle < 60 || agent.angle > 300;

  return (
    <motion.div className="absolute flex flex-col items-center" animate={{ x, y, opacity: arrived ? 1 : 0, scale: arrived ? 1 : 0 }} transition={{ type: 'spring', stiffness: 120 }}>
      <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-4 flex items-center justify-center transition-all duration-500
        ${isSpeaker ? 'bg-black text-white border-black scale-125 shadow-2xl' : 'bg-white border-gray-100 text-gray-200'}`}>
        {agent.icon}
      </div>
      <span className={`mt-3 text-[9px] font-black uppercase tracking-widest ${isSpeaker ? 'text-black' : 'text-gray-300'}`}>{agent.name}</span>

      <AnimatePresence>
        {isSpeaker && speechText && (
          <motion.div 
            initial={{ opacity: 0, y: isTopAgent ? -20 : 20, scale: 0.5 }} 
            animate={{ opacity: 1, y: isTopAgent ? 110 : -130, scale: 1 }} 
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute w-56 md:w-64 bg-white border-2 border-black p-4 rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] z-[300]"
          >
             <div className="text-[9px] font-black uppercase text-[#CCFF00] bg-black inline-block px-2 py-0.5 rounded-md mb-2 tracking-widest">Live Alert</div>
             <p className="text-xs md:text-sm font-bold italic leading-snug text-black">"{speechText}"</p>
             {/* Dynamic Tail positioning */}
             <div className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-black rotate-45 
               ${isTopAgent ? '-top-2 border-t-2 border-l-2' : '-bottom-2 border-b-2 border-r-2'}`} 
             />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}