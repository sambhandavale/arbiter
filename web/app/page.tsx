import React from 'react';
import { 
  ShieldAlert, 
  History, 
  ArrowRight,  
  CloudSun, 
  Truck, 
  BarChart3
} from 'lucide-react';
import Navbar from './components/shared/navbar';
import Footer from './components/shared/footer';
import { LogoCarousel } from './components/home/LogoCarousel';
import RoundTableDebate from './components/home/RoundTableDebate';

const Home = () => {
  return (
    <div className="bg-[#F9F9F9] text-[#0A0A0A] min-h-screen font-sans selection:bg-[#CCFF00] selection:text-black GoogleSans">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-28 pb-20">
          <div className="flex flex-col items-center text-center">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
              The World's First Contradiction Resolver
            </div>

            {/* Main Value Proposition */}
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.85] mb-8 uppercase max-w-5xl">
              Challenge Every <br />
              <span className="text-gray-400 italic">Commitment.</span>
            </h1>

            {/* The "What and Why" Summary */}
            <p className="max-w-3xl text-xl md:text-2xl text-gray-600 mb-10 leading-snug">
              ARBITER is an Adversarial Agentic AI system that **stresses-tests supply chain claims** through structured disagreement. Unlike traditional systems that average data, 
              we deploy specialized adversaries to challenge optimism and uncover the truth.
            </p>

            {/* Unique Value Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-left w-full max-w-4xl">
              <div className="border-l-2 border-[#CCFF00] pl-4">
                <h4 className="font-black text-xs uppercase tracking-widest mb-1">Structured Disagreement</h4>
                <p className="text-sm text-gray-500">We don't force agreement; we analyze why agents differ.</p>
              </div>
              <div className="border-l-2 border-[#CCFF00] pl-4">
                <h4 className="font-black text-xs uppercase tracking-widest mb-1">Adversarial Consensus</h4>
                <p className="text-sm text-gray-500">Resilience emerges when minority risk signals are preserved.</p>
              </div>
              <div className="border-l-2 border-[#CCFF00] pl-4">
                <h4 className="font-black text-xs uppercase tracking-widest mb-1">Gemini Synthesis</h4>
                <p className="text-sm text-gray-500">Technical risk factors translated into actionable verdicts.</p>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-5 bg-black text-white rounded-full font-black text-xl flex items-center gap-2 hover:scale-105 transition shadow-2xl uppercase">
                Stress Test a Supplier <ArrowRight size={20} />
              </button>
              <button className="px-10 py-5 bg-white border border-gray-200 text-black rounded-full font-black text-xl hover:bg-gray-50 transition uppercase">
                View Architecture
              </button>
            </div>
          </div>
        </section>

        {/* The Round Table - Agents Section */}
        <section id="agents" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-100">
          <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 uppercase">
              The Adversarial <span className="text-gray-400">Round Table</span>
            </h2>
            <p className="max-w-2xl mx-auto text-xl text-gray-500 leading-relaxed">
              Four independent perspectives designed to challenge supplier claims, 
              synthesized into a single probabilistic risk score.
            </p>
          </div>
          
          <div className="flex flex-col gap-8">
            {/* Top Row: The Four Adversaries */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-8 gap-6">
              <FeatureCard 
                icon={<ShieldAlert />}
                title="The Skeptic"
                desc="Challenges delivery guarantees using statistical plausibility and variance analysis to detect over-optimism."
                debate="&quot;A 99% OTD claim is mathematically impossible given current global volatility.&quot;"
              />
              <FeatureCard 
                icon={<History />}
                title="The Historian"
                desc="Evaluates historical fulfillment rates and seasonal failure patterns to ground claims in past reality."
                debate="&quot;This supplier has missed this specific delivery window 4 out of the last 5 years.&quot;"
              />
              <FeatureCard 
                icon={<Truck />}
                title="The Logistics Lead"
                desc="Analyzes shipment routes, port congestion, and infrastructure bottlenecks to identify physical transit risks."
                debate="&quot;Port of Ningbo congestion has increased lead times by 15%. The 14-day claim is invalid.&quot;"
              />
              <FeatureCard 
                icon={<CloudSun />}
                title="The Meteorologist"
                desc="Assesses real-time and forecasted weather risks that historically correlate with severe logistics delays."
                debate="&quot;Satellite data confirms a storm surge forming on Route A. Expect a 72-hour standstill.&quot;"
              />
            </div>

            {/* Bottom Row: The Synthesis Layer (Centered Arbitrator) */}
            <div className="max-w-4xl mx-auto w-full mt-4">
              <div className="p-8 bg-black text-white rounded-[40px] border border-gray-800 shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00] opacity-10 blur-[60px]"></div>
                
                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className="w-20 h-20 bg-[#CCFF00] rounded-[24px] flex-shrink-0 flex items-center justify-center">
                    <BarChart3 size={40} className="text-black" />
                  </div>
                  
                  <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                      <span className="h-2 w-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
                      <h3 className="text-2xl font-bold uppercase tracking-tighter">The Confidence Agent</h3>
                    </div>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      Gemini-powered synthesis layer that converts conflicting agent outputs into 
                      transparent, probabilistic confidence scores.
                    </p>
                    <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-xl font-mono text-sm italic text-[#CCFF00]">
                      "Consensus reached: 64.2% confidence. Activating secondary regional supplier now."
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LogoCarousel />

        {/* The Debate Mechanism Section */}
        <RoundTableDebate/>

        {/* Stats Section */}
        <section className="bg-black text-white py-24 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between gap-12 relative z-10">
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">10k+</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Adversarial Clashes / Hr</p>
            </div>
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">84%</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Failure Prediction Rate</p>
            </div>
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">&lt;200ms</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Consensus Latency</p>
            </div>
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">4-Layer</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Agent Architecture</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#CCFF00] opacity-5 blur-[120px] -rotate-12 transform translate-x-1/2"></div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 py-24">
          <div className="bg-[#CCFF00] rounded-[40px] md:rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter text-black leading-tight">
                Stop guessing. <br className="hidden md:block"/> Start debating.
              </h2>
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <button className="w-full md:w-auto px-10 py-5 bg-black text-white rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl">
                  Start Stress Test
                </button>
                <button className="w-full md:w-auto px-10 py-5 border-2 border-black text-black rounded-full font-bold text-xl hover:bg-black/5 transition">
                  Request Case Study
                </button>
              </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-black/10 rounded-full blur-3xl"></div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, debate }:any) => (
  <div className="p-8 bg-white border border-gray-100 rounded-[32px] hover:border-[#CCFF00] transition-all duration-300 group hover:shadow-xl hover:-translate-y-1">
    <div className="w-12 h-12 bg-[#CCFF00] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {React.cloneElement(icon, { size: 22, className: "text-black" })}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
    <div className="pt-4 border-t border-gray-50">
        <p className="text-[10px] font-black uppercase tracking-widest text-[#CCFF00] bg-black inline-block px-2 py-1 rounded">Active Argument</p>
        <p className="text-sm font-mono mt-2 italic text-gray-400 italic">"{debate}"</p>
    </div>
  </div>
);

export default Home;