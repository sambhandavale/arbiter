import React from 'react';
import { 
  ShieldAlert, 
  History, 
  ArrowRight, 
  Search,
  ShieldCheck,
} from 'lucide-react';
import Navbar from './components/shared/navbar';
import Footer from './components/shared/footer';

const Home = () => {
  return (
    <div className="bg-[#F9F9F9] text-[#0A0A0A] min-h-screen font-sans selection:bg-[#CCFF00] selection:text-black GoogleSans">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-24 pb-20">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#CCFF00] animate-pulse"></span>
              Adversarial AI Beta Now Live
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              STRESS TEST <br />
              <span className="text-gray-400">YOUR LOGISTICS.</span>
            </h1>
            <p className="max-w-2xl text-xl text-gray-600 mb-10 leading-relaxed">
              Arbiter deploys multi-agent adversarial intelligence to find the breaking points 
              in your supply chain before the real world does.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-black text-white rounded-full font-bold text-lg flex items-center gap-2 hover:bg-gray-800 transition shadow-lg">
                Deploy Your Agents <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white border border-gray-200 text-black rounded-full font-bold text-lg hover:bg-gray-50 transition">
                View Architecture
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="agents" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Search />}
              title="The Skeptic"
              desc="Continuously crawls global datasets to find hidden vulnerabilities and 'Black Swan' event triggers."
            />
            <FeatureCard 
              icon={<History />}
              title="The Historian"
              desc="Simulates current data against 50 years of supply chain disruptions to predict failure patterns."
            />
            <FeatureCard 
              icon={<ShieldCheck />}
              title="The Arbitrator"
              desc="Synthesizes adversarial inputs into a single, actionable consensus for your operations team."
            />
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-black text-white py-24 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between gap-12 relative z-10">
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">99.9%</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Reliability Consensus</p>
            </div>
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">1.2M</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Agents Active</p>
            </div>
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">&lt;200ms</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Decision Latency</p>
            </div>
            <div>
              <p className="text-[#CCFF00] text-5xl md:text-6xl font-bold mb-2 tracking-tighter">24/7</p>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-black">Adversarial Monitoring</p>
            </div>
          </div>
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#CCFF00] opacity-5 blur-[120px] -rotate-12 transform translate-x-1/2"></div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 py-24">
          <div className="bg-[#CCFF00] rounded-[40px] md:rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter text-black leading-tight">
                Ready to challenge <br className="hidden md:block"/> your logistics?
              </h2>
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <button className="w-full md:w-auto px-10 py-5 bg-black text-white rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl">
                  Start Stress Test
                </button>
                <button className="w-full md:w-auto px-10 py-5 border-2 border-black text-black rounded-full font-bold text-xl hover:bg-black/5 transition">
                  Request Demo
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

const FeatureCard = ({ icon, title, desc }:any) => (
  <div className="p-8 bg-white border border-gray-100 rounded-[32px] hover:border-[#CCFF00] transition-all duration-300 group hover:shadow-xl hover:-translate-y-1">
    <div className="w-12 h-12 bg-[#CCFF00] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {React.cloneElement(icon, { size: 22, className: "text-black" })}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

export default Home;