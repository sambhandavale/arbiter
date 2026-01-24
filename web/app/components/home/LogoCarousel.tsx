export const LogoCarousel = () => {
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

  const doubleSuppliers = [...suppliers, ...suppliers];

  return (
    <div className="w-full bg-white border-y border-gray-100 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <div className="inline-block px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border border-red-100">
          Adversarial Target Environment
        </div>
        <h2 className="text-3xl font-black tracking-tighter uppercase mb-4">
          Global Suppliers <span className="text-gray-400 italic">Under Stress Test</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm text-gray-500 leading-relaxed">
          ARBITER continuously challenges the delivery commitments and historical SLAs of these 
          Tier-1 entities to uncover hidden fragility. We don't just report their data—we stress-test it.
        </p>
      </div>
      
      <div className="flex w-max animate-infinite-scroll">
        {doubleSuppliers.map((supplier, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center justify-center w-[300px] px-12 group"
          >
            <span className="text-xs font-mono text-gray-400 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {supplier.cat.toUpperCase()}
            </span>
            <span className="text-3xl font-black tracking-tighter text-black italic grayscale opacity-30 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500 cursor-default">
              {supplier.name.toUpperCase()}
            </span>
            <div className="mt-4 w-full h-[1px] bg-gray-100 group-hover:bg-[#CCFF00] transition-colors"></div>
          </div>
        ))}
      </div>
    </div>
  );
};