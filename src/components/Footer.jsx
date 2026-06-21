export default function Footer() {
  return (
    <footer className="bg-surface-bright border-t border-navy/10 py-24 px-container-padding">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 border-b border-navy/10 pb-20">
        <div className="md:col-span-4 space-y-8">
          <div className="flex items-center gap-3">
            <img src="/kamora_logo.png" alt="Kamora" className="w-8 h-8 object-contain" />
            <span className="font-black text-xl tracking-tight text-navy font-mono">Kamora Technologies</span>
          </div>
          <p className="text-on-surface-variant text-sm max-w-xs leading-relaxed font-medium">Pioneering the next generation of intelligent enterprise solutions through elite software engineering and human-centric AI.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 border border-navy/10 flex items-center justify-center hover:bg-navy hover:text-white transition-all" href="#"><span className="material-symbols-outlined text-sm">hub</span></a>
            <a className="w-10 h-10 border border-navy/10 flex items-center justify-center hover:bg-navy hover:text-white transition-all" href="#"><span className="material-symbols-outlined text-sm">share</span></a>
          </div>
        </div>
        <div className="md:col-span-2 space-y-8">
          <h5 className="text-[11px] font-black text-navy uppercase tracking-[0.3em] font-mono">Solutions</h5>
          <ul className="space-y-4 text-xs font-bold text-on-surface-variant">
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">Web Dev</a></li>
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">ERP Systems</a></li>
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">CRM Platforms</a></li>
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">AI Agents</a></li>
          </ul>
        </div>
        <div className="md:col-span-2 space-y-8">
          <h5 className="text-[11px] font-black text-navy uppercase tracking-[0.3em] font-mono">Company</h5>
          <ul className="space-y-4 text-xs font-bold text-on-surface-variant">
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">About Us</a></li>
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">Process</a></li>
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">Careers</a></li>
            <li><a className="hover:text-gold transition-colors uppercase tracking-widest" href="#">Blog</a></li>
          </ul>
        </div>
        <div className="md:col-span-4 space-y-8">
          <h5 className="text-[11px] font-black text-navy uppercase tracking-[0.3em] font-mono">Newsletter</h5>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Stay ahead of the curve with our monthly innovation digest.</p>
          <div className="flex border-b-2 border-navy/10 focus-within:border-gold transition-colors">
            <input className="bg-transparent py-4 w-full outline-none text-xs font-bold uppercase tracking-widest" placeholder="EMAIL ADDRESS" type="email" />
            <button className="text-navy p-4 hover:text-gold transition-colors"><span className="material-symbols-outlined">send</span></button>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto mt-16 flex flex-col md:flex-row justify-between items-center gap-10">
        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-[0.3em] font-mono">&copy; 2024 Kamora Technologies. | Privacy Policy | Terms of Service</p>
        <div className="flex gap-12 text-[10px] font-black text-navy uppercase tracking-[0.4em] font-mono">
          <span className="hover:text-gold transition-colors cursor-default">San Francisco</span>
          <span className="hover:text-gold transition-colors cursor-default">London</span>
          <span className="hover:text-gold transition-colors cursor-default">Dubai</span>
        </div>
      </div>
    </footer>
  );
}
