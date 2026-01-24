import React from 'react';
import { ShieldAlert } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200 text-sm">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
        {/* Branding Section */}
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-6">
            <ShieldAlert size={20} className="text-black" />
            <span className="text-xl font-bold tracking-tighter uppercase">ARBITER</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Building resilient supply chains through adversarial multi-agent intelligence. 
            Designed for global scale.
          </p>
        </div>

        {/* Link Groups */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          <FooterGroup 
            title="Agents" 
            links={["Skeptic", "Historian", "Arbitrator"]} 
          />
          <FooterGroup 
            title="Company" 
            links={["About", "Research", "Contact"]} 
          />
          <FooterGroup 
            title="Tech" 
            links={["Gemini API", "FastAPI Docs", "Security"]} 
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-xs">
        <p>© {currentYear} ARBITER. Built for the Build and Grow AI Hackathon.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

const FooterGroup = ({ title, links }: { title: string; links: string[] }) => (
  <div className="flex flex-col gap-4">
    <p className="font-bold uppercase tracking-widest text-[10px] text-gray-400">{title}</p>
    {links.map((link) => (
      <a key={link} href="#" className="hover:text-black transition-colors">
        {link}
      </a>
    ))}
  </div>
);

export default Footer;