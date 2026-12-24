/* Small drawn examples for the service cards. They are decoration, so screen readers skip them. */
const Bar = ({ w, tone = "bg-line" }) => <span className={`block h-2 ${tone}`} style={{ width: w }} />;

const Tick = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 fill-none stroke-gold-ink stroke-[2.2]">
    <path d="M2.5 8.5l3.5 3.5 7.5-8" />
  </svg>
);

export const WebArt = () => (
  <div className="border border-line bg-white shadow-[0_18px_40px_-24px_rgba(13,35,64,.55)]">
    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-2 w-2 rounded-full bg-line" />
      ))}
      <span className="ml-3 bg-mist px-3 py-0.5 text-[13px] text-slate">yourcompany.com</span>
    </div>
    <div className="grid grid-cols-[1.15fr_1fr] gap-4 p-4 sm:p-5">
      <div className="space-y-2.5">
        <p className="text-lg font-semibold leading-tight sm:text-xl">Find your next home</p>
        <Bar w="92%" />
        <Bar w="70%" />
        <span className="inline-block bg-navy px-3 py-1.5 text-[13px] font-semibold text-white">Book a viewing</span>
      </div>
      <div className="relative min-h-[104px] overflow-hidden bg-[#cddcec]">
        <span className="absolute bottom-0 left-[12%] h-[62%] w-[30%] bg-navy" />
        <span className="absolute bottom-0 left-[46%] h-[84%] w-[24%] bg-navy-soft" />
        <span className="absolute bottom-0 left-[74%] h-[46%] w-[26%] bg-gold" />
      </div>
    </div>
  </div>
);

export const MobileArt = () => (
  <div className="mx-auto -mb-6 w-[210px] rounded-t-[26px] border-[6px] border-b-0 border-navy bg-white px-4 pb-6 pt-5">
    <p className="text-[13px] text-slate">Your appointment</p>
    <p className="mt-0.5 text-lg font-semibold">Tuesday, 10:30</p>
    <p className="mt-3 flex items-center gap-1.5 bg-[#f7efdf] px-2.5 py-1.5 text-[13px] font-semibold">
      <Tick /> Confirmed
    </p>
    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[13px] font-semibold">
      <span className="border border-line py-1.5">Reschedule</span>
      <span className="border border-line py-1.5">Cancel</span>
    </div>
  </div>
);

export const CrmArt = () => (
  <div className="grid grid-cols-3 gap-2">
    {[
      ["New", 3],
      ["In progress", 2],
      ["Won", 1],
    ].map(([name, n], c) => (
      <div key={name} className="bg-mist p-2">
        <p className="mb-2 text-[13px] font-semibold">{name}</p>
        <div className="space-y-1.5">
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className={`space-y-1.5 border-l-[3px] bg-white p-2 ${c === 2 ? "border-gold" : "border-navy"}`}>
              <Bar w="85%" />
              <Bar w="50%" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const ErpArt = () => (
  <div className="relative space-y-2 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-0.5 before:bg-gold">
    {["Order received", "Stock reserved", "Invoice sent"].map((t) => (
      <div key={t} className="relative flex items-center gap-3 bg-mist px-3 py-2.5 text-[15px] font-medium">
        <span className="relative h-3.5 w-3.5 rotate-45 border-2 border-gold bg-white" />
        {t}
      </div>
    ))}
  </div>
);

export const CustomArt = () => (
  <div className="divide-y divide-line border border-line text-[15px]">
    {[
      ["AC repair", "Today"],
      ["Site visit", "Tomorrow"],
      ["Final check", "Friday"],
    ].map(([a, b], i) => (
      <div key={a} className="flex items-center justify-between px-3 py-2.5">
        <span className="font-medium">{a}</span>
        <span className={`px-2 py-0.5 text-[13px] font-semibold ${i === 0 ? "bg-navy text-white" : "bg-mist"}`}>{b}</span>
      </div>
    ))}
  </div>
);

export const AgentArt = () => (
  <ol className="space-y-2.5 text-[15px]">
    {["Read the customer's request", "Checked the calendar", "Prepared a booking for Tuesday, 10:30"].map((t, i) => (
      <li key={t} className="flex items-center gap-3 bg-white/[.07] px-4 py-3">
        <span className="font-semibold text-gold">{i + 1}</span>
        {t}
      </li>
    ))}
    <li className="flex flex-wrap items-center justify-between gap-3 bg-gold px-4 py-3 font-semibold text-navy-deep">
      Waiting for your approval
      <span className="bg-navy-deep px-3 py-1 text-[13px] text-white">Approve</span>
    </li>
  </ol>
);

export const ChatArt = () => (
  <div className="flex flex-col gap-2 text-[15px] leading-snug">
    <p className="max-w-[85%] self-end bg-gold px-3.5 py-2.5 text-navy-deep">Are you open on Friday?</p>
    <p className="max-w-[88%] self-start bg-white px-3.5 py-2.5 text-navy">Yes, from 2 pm to 9 pm. Would you like to book a time?</p>
  </div>
);

export const FlowArt = () => (
  <div className="flex items-center text-center text-[13px] font-semibold">
    {["Form", "Sheet", "Email"].map((t, i) => (
      <div key={t} className="flex flex-1 items-center last:flex-none">
        <span className="border border-white/30 bg-white/[.07] px-3 py-3">{t}</span>
        {i < 2 && (
          <svg viewBox="0 0 40 8" preserveAspectRatio="none" className="h-2 min-w-[14px] flex-1">
            <path d="M0 4H40" className="flow stroke-gold" strokeWidth="2" strokeDasharray="5 5" fill="none" />
          </svg>
        )}
      </div>
    ))}
  </div>
);

export const RagArt = () => (
  <div className="bg-white p-4 text-[15px] text-navy">
    <p className="text-slate">What is the notice period?</p>
    <p className="mt-1.5 font-semibold">Two months, in writing.</p>
    <p className="mt-3 border-t border-line pt-2.5 text-[13px] text-gold-ink">From: Rental contract, page 4</p>
  </div>
);

export const IntegrationArt = () => (
  <div className="border border-white/25 p-4 text-[15px]">
    <div className="space-y-2">
      <Bar w="94%" tone="bg-white/25" />
      <Bar w="80%" tone="bg-white/25" />
      <Bar w="88%" tone="bg-white/25" />
    </div>
    <p className="mt-3.5 border-l-[3px] border-gold pl-3 leading-snug">Summary: delivery moved to Monday.</p>
  </div>
);
