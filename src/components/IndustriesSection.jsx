const industries = [
  { icon: "medical_services", label: "Healthcare" },
  { icon: "shopping_cart", label: "Retail" },
  { icon: "school", label: "Education" },
  { icon: "account_balance", label: "Finance" },
];

export default function IndustriesSection() {
  return (
    <section className="py-section-gap px-container-padding bg-surface-bright border-t border-navy/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center gap-24">
        <div className="md:w-1/2">
          <h2 className="text-4xl lg:text-6xl font-black text-navy mb-12 uppercase leading-[1.1]">Serving Across <br />Diverse Industries</h2>
          <div className="grid grid-cols-2 gap-0 border border-navy/10">
            <div className="p-10 flex items-center gap-6 bg-white hover:bg-navy hover:text-white transition-all border-r border-b border-navy/10 group">
              <span className="material-symbols-outlined text-gold group-hover:text-white transition-colors">{industries[0].icon}</span>
              <span className="font-black uppercase text-xs tracking-widest font-mono">{industries[0].label}</span>
            </div>
            <div className="p-10 flex items-center gap-6 bg-white hover:bg-navy hover:text-white transition-all border-b border-navy/10 group">
              <span className="material-symbols-outlined text-gold group-hover:text-white transition-colors">{industries[1].icon}</span>
              <span className="font-black uppercase text-xs tracking-widest font-mono">{industries[1].label}</span>
            </div>
            <div className="p-10 flex items-center gap-6 bg-white hover:bg-navy hover:text-white transition-all border-r border-navy/10 group">
              <span className="material-symbols-outlined text-gold group-hover:text-white transition-colors">{industries[2].icon}</span>
              <span className="font-black uppercase text-xs tracking-widest font-mono">{industries[2].label}</span>
            </div>
            <div className="p-10 flex items-center gap-6 bg-white hover:bg-navy hover:text-white transition-all group">
              <span className="material-symbols-outlined text-gold group-hover:text-white transition-colors">{industries[3].icon}</span>
              <span className="font-black uppercase text-xs tracking-widest font-mono">{industries[3].label}</span>
            </div>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="w-96 h-96 relative flex items-center justify-center border border-navy/10">
            <div className="absolute inset-8 border border-navy/5 animate-spin-slow" />
            <div className="absolute inset-16 border border-gold/20 animate-spin-reverse" />
            <div className="w-64 h-64 border-2 border-navy flex items-center justify-center bg-white shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-navy scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              <span className="material-symbols-outlined text-navy group-hover:text-white text-6xl relative z-10 transition-colors">diversity_3</span>
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold opacity-40" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold opacity-40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
