import React from 'react';
import { ShieldAlert } from 'lucide-react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <div className="pt-6 px-4 w-full">
      <nav className="max-w-7xl mx-auto bg-[#0A0A0A] rounded-full px-6 py-3 md:px-8 md:py-4 flex justify-between items-center text-white shadow-2xl">
        {/* Left: Logo */}
        <div className="flex items-center gap-2 flex-1">
          <div className="w-8 h-8 bg-[#CCFF00] rounded-full flex items-center justify-center shrink-0">
            <ShieldAlert size={18} className="text-black" />
          </div>
          <span className="text-xl font-bold tracking-tighter">ARBITER</span>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-white">
          <a href="#agents" className="hover:text-[#CCFF00] transition-colors">Agents</a>
          <a href="#network" className="hover:text-[#CCFF00] transition-colors">Network</a>
          <a href="#consensus" className="hover:text-[#CCFF00] transition-colors">Consensus</a>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-2 md:gap-3 flex-1">
          <Link href="/auth/login">
            <button className="px-4 py-2 text-sm font-medium hover:text-[#CCFF00] transition-colors cursor-pointer">
              Sign In
            </button>
          </Link>
          
          <Link href="/auth/register">
            <button className="px-5 py-2 text-sm bg-[#CCFF00] text-black rounded-full font-bold hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all active:scale-95 cursor-pointer">
              Get Access
            </button>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;