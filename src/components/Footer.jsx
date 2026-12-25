import { EMAIL, LINKEDIN } from "../site";

const columns = [
  {
    title: "Software",
    links: [
      ["Web development", "#web"],
      ["Mobile apps", "#mobile"],
      ["CRM solutions", "#crm"],
      ["ERP systems", "#erp"],
      ["Custom applications", "#custom"],
    ],
  },
  {
    title: "AI solutions",
    links: [
      ["AI chatbots", "#chatbots"],
      ["Agentic AI", "#agents"],
      ["AI automation", "#automation"],
      ["RAG solutions", "#rag"],
      ["AI integration", "#integration"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Industries", "#industries"],
      ["Our process", "#process"],
      ["FAQ", "#questions"],
      ["Contact us", "#contact"],
      ["Request a call", "#call"],
      ["LinkedIn", LINKEDIN],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-[#c9d5e3]">
      <div className="wrap py-14">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <p className="text-lg font-semibold text-white">Kamora Technologies</p>
            <p className="mt-2 max-w-xs leading-relaxed">Custom software and AI solutions for businesses.</p>
            <p className="mt-4">Kochi, Kerala, India</p>
            <a href={`mailto:${EMAIL}`} className="inline-block break-all py-2 underline underline-offset-4 hover:text-white">
              {EMAIL}
            </a>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="font-semibold text-white">{c.title}</p>
              <ul className="mt-2">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="inline-block py-1.5 hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-white/15 pt-6 text-[15px]">
          &copy; {new Date().getFullYear()} Kamora Technologies
        </p>
      </div>
    </footer>
  );
}
