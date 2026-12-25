const steps = [
  { title: "Consultation", text: "A free 20-minute call to understand your requirements and advise on the right approach." },
  { title: "Proposal", text: "A written plan with the scope, price and delivery date for your approval." },
  { title: "Development", text: "We deliver a first version for your team to test, then complete the full solution." },
  { title: "Launch and support", text: "We resolve issues after launch and adapt the software as your needs change." },
];

export default function Process() {
  return (
    <section id="process" className="bg-mist">
      <div className="wrap py-24 lg:py-36">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="section-title">A clear process from consultation to support</h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate">
            We work on projects of every size, starting from approximately US$500. Larger systems are planned and priced in stages, with your approval at each stage.
          </p>
        </div>
        <ol className="mt-14 grid gap-x-10 lg:mt-20 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-navy pt-7">
              <span
                aria-hidden="true"
                className="absolute -top-[13px] left-1 flex h-6 w-6 rotate-45 items-center justify-center bg-gold text-sm font-bold text-navy-deep"
              >
                <span className="-rotate-45">{i + 1}</span>
              </span>
              <h3 className="text-2xl font-semibold leading-snug tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
