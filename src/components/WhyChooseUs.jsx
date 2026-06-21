const features = [
  { icon: "target", title: "Business-Focused", desc: "Every line of code is written with your bottom line and ROI in mind." },
  { icon: "alt_route", title: "Scalable Architecture", desc: "Systems built to handle growth from 1,000 to 1,000,000 users effortlessly." },
  { icon: "rocket_launch", title: "Future-Ready", desc: "We utilize modular frameworks that adapt to emerging tech trends." },
  { icon: "handshake", title: "Reliable Partnership", desc: "A dedicated team that acts as an extension of your own department." },
  { icon: "lightbulb", title: "Innovation First", desc: "Continuous R&D to ensure you stay ahead of your competitors." },
  { icon: "support_agent", title: "Long-Term Support", desc: "Post-deployment monitoring and optimization to ensure peak performance." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-section-gap px-container-padding bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 prism-grid opacity-10 pointer-events-none" />
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/10">
        <div className="lg:col-span-5 p-16 lg:p-24 space-y-10 border-b lg:border-b-0 lg:border-r border-white/10">
          <span className="font-label-caps text-gold tracking-[0.4em] uppercase text-[10px] font-bold">COMPETITIVE EDGE</span>
          <h2 className="text-4xl lg:text-6xl font-black uppercase leading-tight">Why Industry Leaders Choose Kamora</h2>
          <p className="text-white/60 text-lg font-medium leading-relaxed">We deliver more than technology; we deliver the future of your enterprise through precision engineering and visionary strategy.</p>
          <button className="bg-gold text-navy font-bold px-12 py-6 flex items-center gap-4 hover:bg-white transition-all uppercase tracking-widest text-[12px]">
            LET&apos;S TALK BUSINESS
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-0 divide-x divide-y divide-white/10">
          {features.map((f) => (
            <div key={f.title} className="p-12 hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-gold text-4xl mb-8">{f.icon}</span>
              <h4 className="text-xl font-black mb-4 uppercase tracking-wider font-mono">{f.title}</h4>
              <p className="text-white/50 text-sm font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
