import { useEffect, useRef, useState } from "react";

/* The first page and the services. The blocks on the right build the shape named in `shape`. */
const software = [
  { shape: "web", items: [{ id: "web", name: "Web development", text: "Corporate websites and web platforms that present your business clearly and turn visitors into enquiries." }] },
  { shape: "mobile", items: [{ id: "mobile", name: "Mobile apps", text: "iOS and Android applications for your customers and your staff." }] },
  { shape: "crm", items: [{ id: "crm", name: "CRM solutions", text: "One system for customer records, communication and follow-up." }] },
  { shape: "erp", items: [{ id: "erp", name: "ERP systems", text: "Orders, inventory, invoicing and staff management in one connected system." }] },
  { shape: "custom", items: [{ id: "custom", name: "Custom applications", text: "Software designed around your company's own processes." }] },
];
const ai = [
  { shape: "chat", items: [{ id: "chatbots", name: "AI chatbots", text: "Customer support at any hour on your website or WhatsApp." }] },
  {
    shape: "agents",
    items: [
      { id: "agents", name: "Agentic AI", text: "AI agents that complete tasks across several steps and request approval before important actions." },
      { id: "automation", name: "AI automation", text: "Automatic transfer of information between your business systems." },
    ],
  },
  {
    shape: "documents",
    items: [
      { id: "rag", name: "RAG solutions", text: "Reliable access to your own documents, with the source shown for each answer." },
      { id: "integration", name: "AI integration", text: "AI features added to the software you already use." },
    ],
  },
];
const shapes = ["star", ...software.map((s) => s.shape), ...ai.map((s) => s.shape), "star"];
const FIRST_AI = 1 + software.length;

function Service({ step, dark }) {
  return (
    <div className="step" data-dark={dark || undefined}>
      <div className="step-text">
        {step.items.map((s, i) => (
          <div key={s.id} id={s.id} className={i ? "step-second" : ""}>
            <h3 className={i ? "step-small" : "step-title"}>{s.name}</h3>
            <p className="step-copy">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Journey() {
  const root = useRef(null), canvas = useRef(null), [live, setLive] = useState(false);

  useEffect(() => {
    const steps = [...root.current.querySelectorAll(".step")], html = document.documentElement, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tops = [], queued = false, stop, gone = false;
    const measure = () => { tops = steps.map((el) => el.offsetTop + el.offsetHeight / 2); };
    /* 0 at the middle of the first part, 1 at the middle of the second, and so on. */
    const progress = () => {
      const y = scrollY - root.current.offsetTop + innerHeight / 2;
      if (y <= tops[0]) return 0;
      for (let i = 1; i < tops.length; i++) if (y < tops[i]) return i - 1 + (y - tops[i - 1]) / (tops[i] - tops[i - 1]);
      return tops.length - 1;
    };
    const dark = () => progress() > FIRST_AI - 0.5;
    const paint = () => {
      queued = false;
      const below = scrollY > root.current.offsetTop + root.current.offsetHeight - 64;
      html.dataset.tone = below ? "page" : dark() ? "dark" : "light";
      // On a phone the text fades before it reaches the blocks.
      const phone = innerWidth < 1024;
      steps.forEach((el, i) => {
        const t = el.firstElementChild, top = t.getBoundingClientRect().top;
        const left = i ? (top - innerHeight * 0.3) / (innerHeight * 0.16) : 1 - scrollY / (innerHeight * 0.22);
        t.style.opacity = phone ? Math.min(1, Math.max(0, left)) : "";
        t.style.visibility = phone && left <= 0 ? "hidden" : "";
      });
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    const onSize = () => { measure(); paint(); };
    onSize();
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    document.fonts?.ready.then(onSize);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onSize);
    import("./scene")
      .then((m) => (gone ? null : m.start(canvas.current, { names: shapes, progress, dark, still })))
      .then((s) => { if (gone) s?.(); else if (s) { stop = s; setLive(true); } })
      .catch((e) => console.warn("The 3D picture is not available on this device.", e));
    return () => {
      gone = true;
      stop?.();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onSize);
    };
  }, []);

  return (
    <section ref={root} className="journey" aria-label="Kamora Technologies and its services">
      <div className="stage" aria-hidden="true">
        {!live && <img src="/kamora_logo.png" alt="" className="stage-logo" />}
        <canvas ref={canvas} className={live ? "is-live" : ""} />
      </div>
      <div className="steps">
        <div className="step step-first">
          <div className="step-text">
            <h1 className="hero-title">Custom software and AI solutions for your business</h1>
            <p className="step-copy">
              Kamora Technologies designs and develops websites, mobile applications, CRM and ERP systems, and AI solutions that help
              companies work more efficiently.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href="#contact" className="btn btn-navy">Request a consultation</a>
              <a href="#call" className="py-3 font-semibold underline decoration-gold decoration-2 underline-offset-[7px]">Request a call</a>
              <a href="#services" className="py-3 font-semibold underline decoration-gold decoration-2 underline-offset-[7px]">View our services</a>
            </div>
          </div>
        </div>
        <div id="services">
          <h2 className="sr-only">Software development services</h2>
          {software.map((s) => <Service key={s.shape} step={s} />)}
        </div>
        <div id="ai">
          <h2 className="sr-only">AI and automation solutions</h2>
          {ai.map((s) => <Service key={s.shape} step={s} dark />)}
        </div>
        <div className="step" data-dark>
          <div className="step-text">
            <h3 className="step-title">Clear limits for every AI solution</h3>
            <p className="step-copy">
              Together we define what it may answer, what it must not, and when a member of your team takes over.
            </p>
            <a href="#contact" className="btn btn-gold mt-8">Request a consultation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
