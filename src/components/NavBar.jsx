export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm border-b border-navy/10 z-50">
      <div className="max-w-[1440px] mx-auto px-container-padding py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/kamora_logo.png" alt="Kamora" className="w-10 h-10 object-contain" />
          <span className="font-bold text-xl tracking-tight text-navy font-mono">Kamora Technologies</span>
        </div>
        <div className="hidden md:flex items-center gap-12">
          <a className="text-label-caps font-bold hover:text-gold transition-colors text-[11px]" href="#solutions">SOLUTIONS</a>
          <a className="text-label-caps font-bold hover:text-gold transition-colors text-[11px]" href="#services">SERVICES</a>
          <a className="text-label-caps font-bold hover:text-gold transition-colors text-[11px]" href="#process">PROCESS</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden lg:block text-label-caps font-bold px-6 py-2 border border-navy/20 hover:bg-navy hover:text-white transition-all text-[11px]">BOOK A CONSULTATION</button>
          <button className="text-label-caps font-bold bg-navy text-white px-8 py-2.5 hover:bg-gold transition-all text-[11px]">GET STARTED</button>
        </div>
      </div>
    </nav>
  );
}
