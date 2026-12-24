const questions = [
  {
    q: "Where is Kamora Technologies based?",
    a: "We are based in Kerala, India, and work remotely with companies in any country. You communicate directly with the developers responsible for your project.",
  },
  {
    q: "How does a project begin?",
    a: "Every project begins with a free consultation, followed by a written proposal with the scope, price and delivery date. You may also start with a small first stage before committing to a larger system.",
  },
  {
    q: "Can you work with our existing software?",
    a: "In most cases, yes. If your current software allows data to be shared, we can connect to it. We confirm this before any payment is required.",
  },
  {
    q: "Are there any additional costs?",
    a: "Third-party services such as hosting, WhatsApp messaging and AI usage are charged separately. All expected costs are listed in the proposal before you decide.",
  },
];

export default function Questions() {
  return (
    <section id="questions">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:py-28">
        <h2 className="section-title">Frequently asked questions</h2>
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
