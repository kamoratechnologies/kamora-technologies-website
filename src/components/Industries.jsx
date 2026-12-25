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
    <section id="industries" className="wrap py-24 lg:py-36">
      <h2 className="section-title">Industries we serve</h2>
      <ul className="mt-12 lg:mt-16">
        {industries.map((x) => (
          <li key={x.name} className="row grid gap-2 border-t border-line py-7 last:border-b lg:grid-cols-[1.25fr_1fr] lg:items-baseline lg:gap-10 lg:py-9">
            <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] [font-stretch:112%] lg:text-[2.6rem]">{x.name}</h3>
            <p className="text-lg leading-relaxed text-slate">{x.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
