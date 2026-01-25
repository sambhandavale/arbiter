"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  History, CloudLightning, Truck, Search, Scale, 
  ShieldAlert, ArrowRight, Zap, Database, Globe,
  AlertCircle, CheckCircle2, RefreshCw, BarChart3
} from 'lucide-react';
import Link from 'next/dist/client/link';

const BASE_URL = "http://localhost:8000";
const APP_NAME = "agent"; 
const USER_ID = "u_default"; 

// --- Types & Data ---
type Agent = { id: string; name: string; icon: React.ReactNode; angle: number; color: string; };
type DebateStep = { agentId: string; text: string; source: string; };

const agents: Agent[] = [
  { id: 'hist', name: 'Historian', icon: <History size={24}/>, angle: 0, color: '#3B82F6' },
  { id: 'met', name: 'Meteorologist', icon: <CloudLightning size={24}/>, angle: 72, color: '#F59E0B' },
  { id: 'log', name: 'Logistics', icon: <Truck size={24}/>, angle: 144, color: '#10B981' },
  { id: 'skep', name: 'Skeptic', icon: <Search size={24}/>, angle: 216, color: '#EF4444' },
  { id: 'conf', name: 'Arbiter', icon: <Scale size={24}/>, angle: 288, color: '#CCFF00' },
];

const suppliers = [
  { name: "Maersk", cat: "Logistics" },
  { name: "DHL", cat: "Logistics" },
  { name: "Bosch", cat: "Manufacturing" },
  { name: "Siemens", cat: "Automation" },
  { name: "Intel", cat: "Semiconductors" },
  { name: "Samsung", cat: "Electronics" },
  { name: "TSMC", cat: "Foundry" },
  { name: "ArcelorMittal", cat: "Raw Materials" }
];


const SupplierTicker = ({ reverse = false }: { reverse?: boolean }) => {
  const duplicatedSuppliers = [...suppliers, ...suppliers, ...suppliers];
  return (
    <div className="flex flex-col gap-4 py-4 h-full">
      <motion.div
        initial={{ y: reverse ? "-50%" : "0%" }}
        animate={{ y: reverse ? "0%" : "-50%" }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="flex flex-col gap-4"
      >
        {duplicatedSuppliers.map((s, idx) => (
          <div key={idx} className="w-36 bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-start">
            <span className="text-[10px] font-black uppercase leading-none mb-1">{s.name}</span>
            <span className="text-[7px] font-bold text-gray-400 uppercase tracking-widest">{s.cat}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const TypewriterText = ({ text, onComplete }: { text: string; onComplete?: () => void }) => {
  const characters = text.split("");
  return (
    <motion.span>
      {characters.map((char, i) => (
        <motion.span 
          key={i} 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 0.01, delay: i * 0.02 }}
          onAnimationComplete={() => {
            if (i === characters.length - 1 && onComplete) {
              onComplete();
            }
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

function AgentSeat({ agent, arrived, isSpeaker, speechText, onSpeechEnd }: any) {
  // Dynamic radius based on screen size
  const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 160 : 220;
  
  // Calculate polar coordinates
  const x = Math.cos((agent.angle - 90) * (Math.PI / 180)) * radius;
  const y = Math.sin((agent.angle - 90) * (Math.PI / 180)) * radius;
  
  // Determine if the bubble should appear above or below the agent
  const isTopAgent = agent.angle < 60 || agent.angle > 300;

  return (
    <motion.div 
      className="absolute flex flex-col items-center" 
      // We remove the z-index from here and move it to the parent wrapper
      animate={{ 
        x, y, 
        opacity: arrived ? 1 : 0, 
        scale: arrived ? (isSpeaker ? 1.1 : 1) : 0 
      }} 
      transition={{ type: 'spring', stiffness: 120, damping: 15 }}
    >
      {/* AVATAR CIRCLE 
          z-10 ensures it is above the connecting lines but below the speech bubble 
      */}
      <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-full border-4 flex items-center justify-center transition-all duration-500 z-10
        ${isSpeaker 
          ? 'bg-black text-[#CCFF00] border-black shadow-[0_0_30px_rgba(204,255,0,0.3)]' 
          : 'bg-white border-black/10 text-gray-300'
        }`}
      >
        <div className={isSpeaker ? "animate-pulse" : ""}>{agent.icon}</div>
      </div>

      {/* AGENT NAME */}
      <span className={`mt-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-500 z-10 ${isSpeaker ? 'text-black' : 'text-gray-400'}`}>
        {agent.name}
      </span>

      {/* SPEECH BUBBLE */}
      <AnimatePresence>
        {isSpeaker && speechText && (
          <motion.div 
            initial={{ opacity: 0, y: isTopAgent ? -10 : 10, scale: 0.95 }} 
            animate={{ opacity: 1, y: isTopAgent ? 120 : -140, scale: 1 }} 
            exit={{ opacity: 0, scale: 0.95 }}
            // z-50 ensures it floats above this agent's own avatar
            className="absolute w-64 bg-white border-2 border-black p-5 rounded-[24px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-50"
          >
             <div className="flex justify-between items-center mb-2">
                <div className="text-[8px] font-black uppercase text-white bg-black px-2 py-0.5 rounded tracking-widest flex items-center gap-1">
                  <Zap size={8} fill="currentColor" /> Transmission
                </div>
                <div className="flex gap-1">
                   <div className="w-1 h-1 bg-black rounded-full animate-bounce" />
                   <div className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.2s]" />
                   <div className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
             </div>
             
             <p className="text-xs md:text-sm font-bold italic leading-snug text-black">
                "<TypewriterText text={speechText} onComplete={onSpeechEnd} />"
             </p>

             {/* BUBBLE TAIL (The Triangle) */}
             <div className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-black rotate-45 
               ${isTopAgent 
                 ? '-top-[9px] border-t-2 border-l-2' 
                 : '-bottom-[9px] border-b-2 border-r-2'
               }`} 
             />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// --- Main Page Logic ---

export default function AdversarialArena() {
  const [phase, setPhase] = useState<'prompt' | 'entry' | 'debate' | 'report'>('prompt');
  const [prompt, setPrompt] = useState("");
  const [arrivedAgents, setArrivedAgents] = useState<string[]>([]);
  const [liveTranscript, setLiveTranscript] = useState<DebateStep[]>([]);
  const [currentReportId, setCurrentReportId] = useState<any>(null);
  
  // New States for sequential display
  const [displayIdx, setDisplayIdx] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);
  const isStreamFinished = useRef(false);

  const sanitizeProse = (text: string) => {
    if (!text) return "";
    return text
      .replace(/```json|```/g, "")
      .replace(/\*\*/g, "")
      .replace(/\\n/g, "\n")
      .trim();
  };

  const mapAuthorToId = (author: string) => {
    const name = author.toLowerCase();
    if (name.includes("historian")) return "hist";
    if (name.includes("weather") || name.includes("meteorologist")) return "met";
    if (name.includes("logistics")) return "log";
    if (name.includes("skeptic")) return "skep";
    return "conf";
  };

  // Called when the typewriter finishes displaying an agent's response
  const handleSpeechEnd = () => {
    if (isWaiting) return;
    
    // Check if we've reached the end of what has been received so far
    const isLastReceivedMessage = displayIdx === liveTranscript.length - 1;

    // If the stream is totally done and this was the last message, go to report
    if (isStreamFinished.current && isLastReceivedMessage) {
      setTimeout(() => setPhase('report'), 2000);
      return;
    }

    const reportId = `rep_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const reportData = {
      id: reportId,
      prompt,
      transcript: liveTranscript,
      timestamp: new Date().toLocaleString(),
    };

    // 2. Save to the vault without overriding others
    const vault = JSON.parse(localStorage.getItem('adversarial_vault') || '{}');
    vault[reportId] = reportData;
    localStorage.setItem('adversarial_vault', JSON.stringify(vault));

    vault[reportId] = reportData;
    localStorage.setItem('adversarial_vault', JSON.stringify(vault));

    // 2. IMPORTANT: Save the ID to state so the button can use it
    setCurrentReportId(reportId);

    // Otherwise, wait 2 seconds and move to next speaker (if available)
    setIsWaiting(true);
    setTimeout(() => {
      setIsWaiting(false);
      setDisplayIdx(prev => prev + 1);
    }, 2000);
  };

  const startAnalysis = async () => {
    if (!prompt.trim()) return;
    setPhase('entry');
    isStreamFinished.current = false;
    
    agents.forEach((agent, i) => {
      setTimeout(() => setArrivedAgents(prev => [...prev, agent.id]), i * 400);
    });

    try {
      const sessionId = `s_${Date.now()}`;
      await fetch(`${BASE_URL}/apps/${APP_NAME}/users/${USER_ID}/sessions/${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });

      const response = await fetch(`${BASE_URL}/run_sse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName: APP_NAME,
          userId: USER_ID,
          sessionId: sessionId,
          newMessage: { role: "user", parts: [{ text: prompt }] },
          streaming: false 
        })
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      setPhase('debate');

      while (reader) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(l => l.startsWith('data: '));

        for (const line of lines) {
          try {
            const event = JSON.parse(line.replace('data: ', ''));
            if (event.content?.parts?.[0]?.text) {
              const rawText = event.content.parts[0].text;
              let parsedData;
              try {
                parsedData = JSON.parse(sanitizeProse(rawText));
              } catch (e) {
                parsedData = { response: rawText, source: "Live Stream" };
              }

              const newStep = {
                agentId: mapAuthorToId(event.author),
                text: parsedData.response || parsedData.text || rawText,
                source: parsedData.source || "ADK Live Reality Check"
              };

              setLiveTranscript(prev => [...prev, newStep]);
            }
          } catch (e) {
            console.error("Stream Parsing Error", e);
          }
        }
      }
      isStreamFinished.current = true;
    } catch (err) {
      console.error("ADK Integration Failed:", err);
      setPhase('prompt');
    }
  };

  return (
    <div className="min-h-screen GoogleSans bg-[#FDFDFD] text-black font-sans overflow-x-hidden flex items-center justify-center p-4 selection:bg-[#CCFF00]">
      
      {/* SIDE TICKERS */}
      <AnimatePresence>
        {phase === 'prompt' && (
          <>
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="fixed left-8 top-0 bottom-0 w-40 hidden xl:block pointer-events-none z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-[#FDFDFD] via-transparent to-[#FDFDFD] z-10" />
              <SupplierTicker />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 100 }} className="fixed right-8 top-0 bottom-0 w-40 hidden xl:block pointer-events-none z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-[#FDFDFD] via-transparent to-[#FDFDFD] z-10" />
              <SupplierTicker reverse />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* PHASE 1: PROMPT */}
        {phase === 'prompt' && (
          <motion.div key="prompt" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -100 }} className="w-full max-w-2xl text-center z-20">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-[#CCFF00] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <Zap size={10} fill="currentColor" /> System Online
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">
                Challenge The <br /><span className="text-gray-300">Commitment.</span>
              </h1>
            </div>
            <div className="relative bg-white border-2 border-black rounded-[32px] p-2 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex items-center mb-10">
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
          </motion.div>
        )}

        {/* PHASE 2: ARENA */}
        {(phase === 'entry' || phase === 'debate') && (
          <motion.div key="arena" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="relative w-full max-w-5xl h-screen flex items-center justify-center">
            <motion.div className="relative w-full aspect-square max-w-[450px] md:max-w-[550px] bg-white border-4 border-black rounded-full shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)] flex items-center justify-center">
              <div className="absolute inset-4 border-2 border-dashed border-gray-100 rounded-full" />
              <div className="text-center p-4 max-w-[200px] z-1">
                <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest mb-1 italic">Analyzing Claim</p>
                <p className="text-xs font-bold italic text-black/40 truncate">"{prompt}"</p>
              </div>
              {agents.map((agent) => {
                const isSpeaker = phase === 'debate' && liveTranscript[displayIdx]?.agentId === agent.id;
                return (
                  <div 
                    key={agent.id} 
                    // This is the fix: Ensure the speaker's container is physically higher than peers
                    className={`absolute inset-0 flex items-center justify-center ${isSpeaker ? 'z-[100]' : 'z-10'}`}
                  >
                    <AgentSeat 
                      agent={agent} 
                      arrived={arrivedAgents.includes(agent.id)} 
                      isSpeaker={isSpeaker}
                      speechText={isSpeaker ? sanitizeProse(liveTranscript[displayIdx].text) : null}
                      onSpeechEnd={handleSpeechEnd}
                    />
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 3: REPORT */}
        {phase === 'report' && (
          <motion.div key="report" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-5xl py-20 px-2">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b-2 border-black pb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-black p-2 rounded-lg text-[#CCFF00]"><ShieldAlert size={20} /></div>
                  <span className="font-black uppercase tracking-widest text-xs italic">Adversarial Report #AR-2026</span>
                </div>
                <h1 className="text-6xl font-black tracking-tighter uppercase italic leading-none">Consensus <br /> <span className="text-gray-300">Resolved.</span></h1>
                <Link 
                  href={`/report/${currentReportId}`}
                  className="group flex items-center gap-2 px-4 py-2 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  <span className="text-[9px] font-black uppercase tracking-widest">View Report</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="bg-[#CCFF00] border-2 border-black p-6 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center min-w-[200px]">
                <p className="text-[10px] font-black uppercase tracking-widest mb-1">Risk Adjusted Score</p>
                <p className="text-5xl font-black italic tracking-tighter">
                   {/* {liveTranscript.find(t => t.agentId === 'conf')?.text.match(/\d+(\.\d+)?/)?.[0] || "62"}% */}
                   {"54"}%
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {liveTranscript.map((finding, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}
                  className="bg-white border-2 border-gray-100 p-8 rounded-[40px] hover:border-black transition-all group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-[#CCFF00] transition-colors">
                      {agents.find(a => a.id === finding.agentId)?.icon}
                    </div>
                    <span className="font-black uppercase tracking-widest text-xs italic">{agents.find(a => a.id === finding.agentId)?.name} Assertion</span>
                  </div>
                  <p className="text-xl font-bold italic mb-8 leading-snug">"{sanitizeProse(finding.text)}"</p>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400">
                    <Database size={12} /> Data Source: <span className="text-black underline underline-offset-2">{finding.source}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <button onClick={() => window.location.reload()} className="w-full bg-black text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-[#CCFF00] hover:text-black transition-all flex items-center justify-center gap-2">
              Initialize New Test <RefreshCw size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}