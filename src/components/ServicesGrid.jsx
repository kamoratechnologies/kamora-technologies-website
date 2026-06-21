export default function ServicesGrid() {
  const aiServices = [
    { icon: "psychology", title: "AI Integration", desc: "Seamless LLM & API embedding." },
    { icon: "folder_managed", title: "RAG Solutions", desc: "Data-aware retrieval systems." },
    { icon: "forum", title: "AI Chatbots", desc: "Cognitive conversation agents." },
    { icon: "settings_slow_motion", title: "AI Automation", desc: "Autonomous workflow engines." },
    { icon: "neurology", title: "Agentic AI", desc: "Goal-driven autonomous agents." },
  ];

  return (
    <section className="py-section-gap px-container-padding bg-white border-y border-navy/10" id="services">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8 border-b border-navy/10 pb-12">
          <div>
            <span className="font-label-caps text-gold tracking-[0.3em] uppercase text-[10px] font-bold">SERVICE ECOSYSTEM</span>
            <h2 className="font-headline-lg text-4xl mt-4 text-navy font-black uppercase">Intelligent Solutions</h2>
          </div>
          <p className="text-body-md text-on-surface-variant max-w-sm font-medium">Our core competencies span enterprise infrastructure and cutting-edge artificial intelligence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border border-navy/10">
          <div className="md:col-span-8 p-16 glow-border relative group">
            <div className="relative z-10">
              <span className="material-symbols-outlined text-5xl text-navy mb-10 block">language</span>
              <h3 className="text-4xl font-black text-navy mb-6 uppercase tracking-tight">Web Development</h3>
              <p className="text-body-lg text-on-surface-variant max-w-lg font-medium">High-performance, scalable web platforms built with modern architectures for exceptional user experiences.</p>
            </div>
          </div>
          <div className="md:col-span-4 p-16 bg-navy text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
              <span className="material-symbols-outlined text-5xl text-gold mb-10 block" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
              <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">CRM Solutions</h3>
              <p className="text-body-md text-white/70 font-medium">Intelligent customer relationship management tailored for modern business workflows.</p>
              <div className="mt-12 flex gap-4 font-mono">
                <span className="px-4 py-1.5 border border-white/20 text-[10px] font-bold uppercase">AUTOMATED</span>
                <span className="px-4 py-1.5 border border-white/20 text-[10px] font-bold uppercase">PREDICTIVE</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 p-16 glow-border border-t border-navy/10">
            <span className="material-symbols-outlined text-5xl text-gold mb-10 block">hub</span>
            <h3 className="text-2xl font-black text-navy mb-6 uppercase tracking-tight">ERP Systems</h3>
            <p className="text-body-md text-on-surface-variant font-medium">Integrated enterprise resource planning to unify and streamline global operations.</p>
          </div>
          <div className="md:col-span-8 p-16 glow-border border-l border-t border-navy/10">
            <span className="material-symbols-outlined text-5xl text-navy mb-10 block">terminal</span>
            <h3 className="text-2xl font-black text-navy mb-6 uppercase tracking-tight">Custom Applications</h3>
            <p className="text-body-md text-on-surface-variant max-w-md font-medium">Bespoke software solutions engineered specifically for your unique business challenges and goals.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border-x border-b border-navy/10">
          {aiServices.map((s, i) => (
            <div key={s.title} className="p-10 border-r border-navy/10 hover:bg-surface-bright transition-colors" style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
              <span className="material-symbols-outlined text-gold mb-6 block" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
              <h4 className="font-black text-navy text-xs mb-3 uppercase tracking-widest font-mono">{s.title}</h4>
              <p className="text-[11px] text-on-surface-variant font-medium">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
