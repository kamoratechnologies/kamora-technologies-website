const questions = [
  {
    q: "Who will do the work?",
    a: "We are a two-person team in Kerala, India, and we work remotely, so your company can be in any country. You talk directly to the people who build your software.",
  },
  {
    q: "You are a new company. Why should we trust you?",
    a: "Don't take our word for it. Start with one small piece of work with a written plan, a price and a date. Test it, then decide if you want more.",
  },
  {
    q: "Do we have to replace the software we use now?",
    a: "Usually not. If your current software can share its data, we connect to it. We check this before you pay for anything.",
  },
  {
    q: "What costs extra?",
    a: "Services from other companies, such as hosting, WhatsApp message fees and AI usage. We list them in the plan before you decide.",
  },
];

export default function Questions() {
  return (
    <section id="questions">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:py-28">
        <h2 className="section-title">Questions people ask first</h2>
        <dl>
          {questions.map((x) => (
            <div key={x.q} className="border-b border-line py-6 first:pt-0 last:border-0">
              <dt className="text-xl font-semibold">{x.q}</dt>
              <dd className="mt-2 max-w-2xl leading-relaxed text-slate">{x.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
