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
  { id: "web", name: "Web development", text: "Fast websites and web platforms that explain what you do and bring the enquiry to you.", Art: WebArt, wide: true },
  { id: "mobile", name: "Mobile apps", text: "iPhone and Android apps for your customers or your staff.", Art: MobileArt },
  { id: "crm", name: "CRM solutions", text: "Every customer, call and reminder in one place.", Art: CrmArt },
  { id: "erp", name: "ERP systems", text: "Orders, stock, invoices and staff in one connected system.", Art: ErpArt },
  { id: "custom", name: "Custom applications", text: "Tools made for the way your company already works.", Art: CustomArt },
];

const ai = [
  { id: "chatbots", name: "AI chatbots", text: "Answer customers day and night on your website or WhatsApp.", Art: ChatArt },
  { id: "agents", name: "Agentic AI", text: "Agents that carry a task through several steps and ask you before anything important.", Art: AgentArt, wide: true },
  { id: "automation", name: "AI automation", text: "Move information between your tools without anyone copying it.", Art: FlowArt },
  { id: "rag", name: "RAG solutions", text: "Answers from your own documents, with the page they came from.", Art: RagArt },
  { id: "integration", name: "AI integration", text: "Add AI to the software you already use.", Art: IntegrationArt },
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
          <h2 className="section-title max-w-3xl">Software your team will actually use</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {software.map((s) => (
              <Card key={s.id} item={s} />
            ))}
          </div>
        </div>
      </section>
      <section id="ai" className="bg-navy-deep text-white">
        <div className="wrap py-20 lg:py-28">
          <h2 className="section-title max-w-3xl">AI that takes work off the desk</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {ai.map((s) => (
              <Card key={s.id} item={s} dark />
            ))}
          </div>
          <p className="mt-8 max-w-2xl leading-relaxed text-[#c9d5e3]">
            Any AI can make mistakes. We agree with you what it may answer, what it must not, and when it passes the customer to a
            person.
          </p>
        </div>
      </section>
    </>
  );
}
