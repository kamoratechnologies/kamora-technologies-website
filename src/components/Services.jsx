import {
  AgentArt,
  ChatArt,
  CrmArt,
  CustomArt,
  ErpArt,
  FlowArt,
  IntegrationArt,
  MobileArt,
  RagArt,
  WebArt,
} from "./Vignettes";

const software = [
  { id: "web", name: "Web development", text: "Corporate websites and web platforms that present your business clearly and turn visitors into enquiries.", Art: WebArt, wide: true },
  { id: "mobile", name: "Mobile apps", text: "iOS and Android applications for your customers and your staff.", Art: MobileArt },
  { id: "crm", name: "CRM solutions", text: "One system for customer records, communication and follow-up.", Art: CrmArt },
  { id: "erp", name: "ERP systems", text: "Orders, inventory, invoicing and staff management in one connected system.", Art: ErpArt },
  { id: "custom", name: "Custom applications", text: "Software designed around your company's own processes.", Art: CustomArt },
];

const ai = [
  { id: "chatbots", name: "AI chatbots", text: "Customer support at any hour on your website or WhatsApp.", Art: ChatArt },
  { id: "agents", name: "Agentic AI", text: "AI agents that complete tasks across several steps and request approval before important actions.", Art: AgentArt, wide: true },
  { id: "automation", name: "AI automation", text: "Automatic transfer of information between your business systems.", Art: FlowArt },
  { id: "rag", name: "RAG solutions", text: "Reliable access to your own documents, with the source shown for each answer.", Art: RagArt },
  { id: "integration", name: "AI integration", text: "AI features added to the software you already use.", Art: IntegrationArt },
];

function Card({ item, dark }) {
  const { id, name, text, Art, wide } = item;
  return (
    <article
      id={id}
      className={`cut rise scroll-mt-12 flex flex-col overflow-hidden p-6 sm:p-7 ${dark ? "bg-navy" : "bg-white"} ${
        wide ? "md:col-span-2 lg:col-span-4 lg:grid lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-10" : "lg:col-span-2"
      }`}
    >
      <div>
        <h3 className={`font-semibold tracking-tight ${wide ? "text-3xl" : "text-2xl"}`}>{name}</h3>
        <p className={`mt-2.5 leading-relaxed ${wide ? "text-lg" : ""} ${dark ? "text-[#c9d5e3]" : "text-slate"}`}>{text}</p>
      </div>
      <div aria-hidden="true" className={wide ? "mt-7 lg:mt-0" : "mt-auto pt-7"}>
        <Art />
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <>
      <section id="services" className="bg-mist">
        <div className="wrap py-20 lg:py-28">
          <h2 className="section-title max-w-3xl">Software development services</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {software.map((s) => (
              <Card key={s.id} item={s} />
            ))}
          </div>
        </div>
      </section>
      <section id="ai" className="bg-navy-deep text-white">
        <div className="wrap py-20 lg:py-28">
          <h2 className="section-title max-w-3xl">AI and automation solutions</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {ai.map((s) => (
              <Card key={s.id} item={s} dark />
            ))}
          </div>
          <p className="mt-8 max-w-2xl leading-relaxed text-[#c9d5e3]">
            Every AI solution is set up with clear limits. Together we define what it may answer, what it must not, and when a
            member of your team takes over.
          </p>
        </div>
      </section>
    </>
  );
}
