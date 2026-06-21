import CountUp from './CountUp';

export default function AboutSection() {
  return (
    <>
      <section className="border-b border-navy/10 bg-white" id="solutions">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-navy/10">
            <div className="p-16 text-center">
              <p className="text-6xl font-black text-navy font-mono">
                <CountUp to={150} suffix="+" className="text-6xl font-black text-navy font-mono" />
              </p>
              <p className="font-label-caps text-on-primary-container mt-4 text-[11px] tracking-widest">PROJECTS DELIVERED</p>
            </div>
            <div className="p-16 text-center">
              <p className="text-6xl font-black text-navy font-mono">
                <CountUp to={99} suffix="%" className="text-6xl font-black text-navy font-mono" />
              </p>
              <p className="font-label-caps text-on-primary-container mt-4 text-[11px] tracking-widest">CLIENT RETENTION</p>
            </div>
            <div className="p-16 text-center">
              <p className="text-6xl font-black text-navy font-mono">
                <CountUp to={24} className="text-6xl font-black text-navy font-mono" />/<CountUp to={7} className="text-6xl font-black text-navy font-mono" />
              </p>
              <p className="font-label-caps text-on-primary-container mt-4 text-[11px] tracking-widest">INTELLIGENT SUPPORT</p>
            </div>
            <div className="p-16 text-center">
              <p className="text-6xl font-black text-navy font-mono">
                <CountUp to={10} suffix="x" className="text-6xl font-black text-navy font-mono" />
              </p>
              <p className="font-label-caps text-on-primary-container mt-4 text-[11px] tracking-widest">SCALING CAPACITY</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-section-gap px-container-padding bg-surface-bright">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="border-l-4 border-gold pl-10">
            <span className="font-label-caps text-gold tracking-[0.3em] uppercase text-[10px] font-bold">OUR PHILOSOPHY</span>
            <h2 className="font-headline-lg text-4xl lg:text-6xl mt-6 text-navy font-black uppercase leading-tight">Empowering Businesses <br />Through Technology</h2>
            
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4 font-mono text-gold text-sm font-bold uppercase tracking-widest">
              [ ARCHITECTING ECOSYSTEMS ]
            </div>
            <div className="md:col-span-8">
              <p className="text-body-lg text-on-surface-variant leading-relaxed font-medium">
                At Kamora Technologies, we combine modern software engineering with intelligent automation to create reliable, scalable, and future-ready solutions. We don&apos;t just build software; we architect ecosystems that drive growth and operational excellence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
