"use client";

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, Database, ArrowLeft, 
  RefreshCw, Zap as ZapIcon, LayoutPanelLeft 
} from 'lucide-react';
import Link from 'next/link';

export default function ReportViewer() {
  const { id } = useParams();
  const router = useRouter();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    // Access the specific report via its unique ID
    const vault = JSON.parse(localStorage.getItem('adversarial_vault') || '{}');
    const data = vault[id as string];
    
    if (data) {
      setReport(data);
    }
  }, [id]);

  if (!report) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-black border-t-[#CCFF00] rounded-full animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">Decrypting Archive...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-black p-6 md:p-20 font-sans selection:bg-[#CCFF00]">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Header */}
        <div className="flex justify-between items-center mb-16">
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white px-4 py-2 border-2 border-black rounded-full transition-all">
            <ArrowLeft size={14} /> New Simulation
          </Link>
          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
            Internal ID: {id}
          </div>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8 border-b-8 border-black pb-12">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-black p-3 rounded-2xl text-[#CCFF00] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)]">
                <ShieldAlert size={32} />
              </div>
              <div>
                <span className="block font-black uppercase tracking-widest text-[10px] leading-none mb-1">Final Transmission Report</span>
                <span className="block text-gray-400 text-[10px] font-bold uppercase tracking-widest">{report.timestamp}</span>
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8]">
              Risk <br /> <span className="text-gray-300">Audited.</span>
            </h1>
          </div>

          <div className="bg-[#CCFF00] border-4 border-black p-10 rounded-[40px] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center min-w-[280px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
               <ZapIcon size={80} />
            </div>
            <p className="text-[12px] font-black uppercase tracking-widest mb-2 relative z-10">Consensus Confidence</p>
            <p className="text-8xl font-black italic tracking-tighter relative z-10">
              {54}%
            </p>
          </div>
        </div>

        {/* Analysis Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-2">
             <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
               <LayoutPanelLeft size={14} /> Subject Analysis
             </h3>
             <div className="bg-white border-2 border-black p-8 rounded-[32px] shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)]">
                <p className="text-2xl md:text-3xl font-bold italic leading-tight text-black">
                   "{report.prompt}"
                </p>
             </div>
          </div>
          
          <div className="bg-black text-white p-8 rounded-[32px] flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-4">
                <Database size={16} className="text-[#CCFF00]" />
                <span className="text-[10px] font-black uppercase tracking-widest">Metadata</span>
             </div>
             <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-2">
                   <span className="text-[10px] font-bold text-gray-500 uppercase">Status</span>
                   <span className="text-[10px] font-black text-[#CCFF00] uppercase tracking-widest">Verified</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                   <span className="text-[10px] font-bold text-gray-500 uppercase">Entities</span>
                   <span className="text-[10px] font-black uppercase tracking-widest">5 Agents</span>
                </div>
             </div>
          </div>
        </div>

        {/* Detailed Assertions */}
        <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8">Detailed Agent Assertions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {report.transcript.map((finding: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white border-2 border-black p-10 rounded-[48px] shadow-[8px_8px_0px_0px_rgba(0,0,0,0.03)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-1 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-black text-[#CCFF00] rounded-2xl flex items-center justify-center font-black text-xs uppercase shadow-lg group-hover:rotate-6 transition-transform">
                  {finding.agentId.slice(0, 4)}
                </div>
                <div>
                  <span className="block font-black uppercase tracking-widest text-[10px] italic">Agent Verdict</span>
                  <span className="block text-[8px] font-black text-gray-400 uppercase tracking-[0.2em]">Sequence No. 0{idx + 1}</span>
                </div>
              </div>
              
              <p className="text-xl font-bold italic mb-10 leading-snug text-black">
                "{finding.text}"
              </p>
              
              <div className="pt-6 border-t border-gray-100 flex items-center gap-2">
                <Database size={12} className="text-gray-300" />
                <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Source:</span>
                <span className="text-[9px] font-black uppercase text-black underline underline-offset-2">{finding.source}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Action */}
        <div className="flex flex-col md:flex-row gap-4">
           <button 
             onClick={() => window.print()}
             className="flex-1 bg-white border-2 border-black text-black py-6 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
           >
             Download Hardcopy
           </button>
           <Link 
             href="/"
             className="flex-[2] bg-black text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-[#CCFF00] hover:text-black transition-all text-center flex items-center justify-center gap-3"
           >
             Initialize New Analysis <RefreshCw size={18} />
           </Link>
        </div>
      </div>
    </div>
  );
}