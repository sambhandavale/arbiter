export const AuthLayout = ({ children, title, subtitle }: any) => (
  <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-[#CCFF00] selection:text-black">
    {/* Technical Grid & Glows */}
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
    <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#CCFF00] opacity-[0.03] blur-[120px] rounded-full"></div>
    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500 opacity-[0.02] blur-[120px] rounded-full"></div>

    <div className="w-full max-w-md relative z-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
          <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Secure Access Protocol</span>
        </div>
        <h1 className="text-4xl font-black tracking-tighter uppercase mb-2 italic">
          ARBITER <span className="text-white/20">OS</span>
        </h1>
        <p className="text-white/40 text-sm uppercase tracking-widest">{subtitle}</p>
      </div>
      {children}
    </div>
  </div>
);