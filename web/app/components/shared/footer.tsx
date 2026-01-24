import React from 'react';
import { ShieldAlert } from 'lucide-react';

const Footer = () => {
  // Using the current year for the Build and Grow AI Hackathon 2.0 (2026)
  const currentYear = 2026;

  return (
    <footer className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200 text-sm">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
        {/* Branding Section */}
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-black p-1.5 rounded-lg">
                <ShieldAlert size={18} className="text-[#CCFF00]" />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase italic">ARBITER</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Revolutionizing supply chain resilience through <strong>Adversarial Consensus</strong>. 
            Where agents disagree to find the truth.
          </p>
        </div>

        {/* Link Groups */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          <FooterGroup 
            title="The Adversaries" 
            links={["Skeptic", "Historian", "Meteorologist", "Arbitrator"]} 
          />
          <FooterGroup 
            title="Infrastructure" 
            links={["Google ADK", "Firebase", "Gemini 1.5 Pro", "FastAPI"]} 
          />
          <FooterGroup 
            title="Resources" 
            links={["Architecture", "Research Paper", "API Docs", "GitHub"]} 
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-xs">
        <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#CCFF00]"></span>
            <p>© {currentYear} ARBITER. Built for the Build and Grow AI Hackathon 2.0.</p>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black transition-colors">Security Protocol</a>
          <a href="#" className="hover:text-black transition-colors">Privacy</a>
          <a href="#" className="hover:text-black transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

const FooterGroup = ({ title, links }: { title: string; links: string[] }) => (
  <div className="flex flex-col gap-4">
    <p className="font-bold uppercase tracking-widest text-[10px] text-gray-400">{title}</p>
    <div className="flex flex-col gap-2">
        {links.map((link) => (
        <a key={link} href="#" className="text-gray-600 hover:text-black transition-colors">
            {link}
        </a>
        ))}
    </div>
  </div>
);

export default Footer;