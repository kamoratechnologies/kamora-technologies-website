import { useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#ai", label: "AI solutions" },
  { href: "#industries", label: "Industries" },
  { href: "#process", label: "Our process" },
  { href: "#questions", label: "FAQ" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="top-bar fixed inset-x-0 top-0 z-50"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-16 w-full max-w-[84rem] px-5 sm:px-8 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" onClick={close}>
          <span className="cut-sm bg-white p-1">
            <img src="/kamora_logo.png" alt="" width="32" height="32" className="h-8 w-8 object-contain" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Kamora Technologies</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="py-2 text-[15px] font-medium hover:underline hover:decoration-gold hover:decoration-2 hover:underline-offset-[7px]">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-navy !min-h-[42px] !px-5 !text-[15px]">
            Contact us
          </a>
        </nav>
        <button
          type="button"
          className="-mr-2 min-h-[44px] px-2 font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-current/15 bg-inherit lg:hidden">
          <div className="wrap flex flex-col py-2">
            {[...links, { href: "#call", label: "Request a call" }, { href: "#contact", label: "Contact us" }].map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="border-b border-current/15 py-3.5 font-medium last:border-0">
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
