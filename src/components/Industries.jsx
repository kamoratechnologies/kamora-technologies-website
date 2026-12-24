const industries = [
  { name: "Clinics and healthcare", text: "Doctor appointments, patient reminders and one shared calendar" },
  { name: "Real estate", text: "Enquiries, viewings, listings and repair requests" },
  { name: "Car dealers and retail", text: "Stock online, test drives, orders and reminders" },
  { name: "Schools and training", text: "Admissions, course bookings, fees and certificates" },
  { name: "Finance and accounting", text: "Client documents, deadlines and approvals" },
  { name: "Travel and logistics", text: "Bookings, quotes, drivers and delivery status" },
];

export default function Industries() {
  return (
    <section id="industries" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
      <h2 className="section-title lg:sticky lg:top-28 lg:self-start">What we can build for your industry</h2>
      <ul>
        {industries.map((x) => (
          <li key={x.name} className="group grid gap-1 border-t border-line py-6 last:border-b sm:grid-cols-2 sm:items-baseline sm:gap-8">
            <h3 className="text-2xl font-semibold tracking-tight">{x.name}</h3>
            <p className="leading-relaxed text-slate">{x.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
