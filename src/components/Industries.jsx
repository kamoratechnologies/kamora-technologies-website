const industries = [
  { name: "Clinics and healthcare", text: "Appointment booking, patient reminders and shared calendars" },
  { name: "Real estate", text: "Enquiry management, viewings, listings and maintenance requests" },
  { name: "Automotive and retail", text: "Online inventory, test drive booking, orders and customer reminders" },
  { name: "Education and training", text: "Admissions, course booking, fees and certificates" },
  { name: "Finance and accounting", text: "Client portals, document collection, deadlines and approvals" },
  { name: "Travel and logistics", text: "Bookings, quotations, driver scheduling and delivery tracking" },
];

export default function Industries() {
  return (
    <section id="industries" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
      <h2 className="section-title lg:sticky lg:top-28 lg:self-start">Industries we serve</h2>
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
