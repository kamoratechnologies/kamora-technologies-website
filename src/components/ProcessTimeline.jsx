const steps = [
  { num: "01", title: "Discover", desc: "In-depth audit of your current systems and identifying expansion opportunities." },
  { num: "02", title: "Design", desc: "Architecting user journeys and technical blueprints with precision and clarity." },
  { num: "03", title: "Develop", desc: "High-velocity engineering using the most robust modern technology stacks." },
  { num: "04", title: "Deploy", desc: "Seamless integration into your production environment with zero downtime." },
  { num: "05", title: "Optimize", desc: "AI-driven monitoring and continuous iterative improvement for peak performance." },
];

export default function ProcessTimeline() {
  return (
    <section className="py-section-gap px-container-padding bg-white" id="process">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-24">
          <span className="font-label-caps text-gold tracking-[0.4em] uppercase text-[10px] font-bold">METHODOLOGY</span>
          <h2 className="text-4xl lg:text-6xl font-black text-navy mt-6 uppercase">Our Strategic Process</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 border border-navy/10">
          {steps.map((step, i) => (
            <div key={step.num} className={`p-12 group hover:bg-surface-bright transition-colors ${i < steps.length - 1 ? "border-r border-navy/10" : ""}`}>
              <span className="text-5xl font-black text-navy/10 font-mono group-hover:text-gold transition-colors">{step.num}</span>
              <h3 className="font-black text-navy mt-8 uppercase tracking-widest text-sm font-mono">{step.title}</h3>
              <p className="text-on-surface-variant text-sm mt-4 font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
