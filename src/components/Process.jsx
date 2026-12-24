const steps = [
  { title: "A free 20-minute call", text: "You show us the task. We tell you honestly whether software is the right answer." },
  { title: "A written plan", text: "What we will build, the price and the date, in plain words." },
  { title: "A small first version", text: "You test it with your own team before we build the rest." },
  { title: "Help after launch", text: "We fix what comes up and adjust it as your work changes." },
];

export default function Process() {
  return (
    <section id="process" className="bg-mist">
      <div className="wrap py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="section-title">Start small, see it work, then grow</h2>
          <p className="max-w-xl text-lg leading-relaxed text-slate">
            Small jobs start from about US$500. Larger systems are planned and priced in stages, so you decide after each one.
          </p>
        </div>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-navy pt-7">
              <span
                aria-hidden="true"
                className="absolute -top-[13px] left-1 flex h-6 w-6 rotate-45 items-center justify-center bg-gold text-sm font-bold text-navy-deep"
              >
                <span className="-rotate-45">{i + 1}</span>
              </span>
              <h3 className="text-xl font-semibold leading-snug">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
