export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 flex items-center prism-grid overflow-hidden">
      <div className="scanline" />
      <div className="max-w-[1440px] mx-auto px-container-padding w-full grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
        <div className="p-12 lg:p-20 border border-navy/10 bg-white backdrop-blur-sm space-y-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-navy/20 bg-white text-label-caps font-bold text-navy text-[10px]">
            <span className="w-2 h-2 bg-gold animate-pulse" />
            SYSTEM STATUS: INNOVATION REDEFINED
          </div>
          <h1 className="font-display-hero text-5xl lg:text-7xl text-navy leading-[1.05] font-black tracking-tighter uppercase">
            Building <br />Intelligent <br />
            <span className="text-gold">Digital Solutions</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-lg font-medium leading-relaxed">
            Kamora Technologies specializes in Web Development, ERP &amp; CRM Solutions, and custom Web Applications that help businesses scale and operate efficiently. We also provide AI integrations, intelligent automation, chatbots, and advanced AI solutions.
          </p>
          <div className="flex flex-wrap gap-0 pt-4">
            <button className="bg-navy text-white font-label-caps px-12 py-6 hover:bg-gold transition-colors text-[12px] border-r border-white/10">EXPLORE SOLUTIONS</button>
            <button className="bg-white border-y border-r border-navy/10 font-label-caps px-12 py-6 hover:bg-surface-container transition-colors text-[12px] text-navy">OUR SERVICES</button>
          </div>
        </div>
        <div className="relative">
          <div className="relative h-full min-h-[500px] overflow-hidden border-y border-r border-navy/10">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-navy/10 mix-blend-multiply pointer-events-none" />
            <div className="absolute top-8 left-8 text-white font-mono text-[10px] space-y-1 opacity-60">
              <p>LATENCY: 12ms</p>
              <p>THROUGHPUT: 4.8 TB/S</p>
              <p>Uptime: 99.999%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
