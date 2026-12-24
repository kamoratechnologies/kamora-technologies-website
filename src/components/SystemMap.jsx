/* The eight-point star from the logo, with one service at each point. */
const nodes = [
  { x: 300, y: 56, label: "Web", href: "#web" },
  { x: 474, y: 126, label: "Mobile", href: "#mobile" },
  { x: 512, y: 300, label: "CRM", href: "#crm" },
  { x: 474, y: 474, label: "ERP", href: "#erp" },
  { x: 300, y: 544, label: "Agents", href: "#agents" },
  { x: 126, y: 474, label: "Automation", href: "#automation" },
  { x: 88, y: 300, label: "Chatbots", href: "#chatbots" },
  { x: 126, y: 126, label: "Custom apps", href: "#custom" },
];
const loop = (list) => `M${list.map((n) => `${n.x} ${n.y}`).join("L")}Z`;
const diamond = loop(nodes.filter((_, i) => i % 2 === 0));
const square = loop(nodes.filter((_, i) => i % 2 === 1));

export default function SystemMap() {
  return (
    <svg viewBox="0 0 600 600" className="mx-auto block w-full max-w-[560px]" role="group" aria-label="Our services">
      <g fill="none" stroke="#5f7fa6" strokeOpacity=".55" strokeWidth="1.5">
        <path d={diamond} />
        <path d={square} />
        {nodes.map((n) => (
          <path key={n.label} d={`M${n.x} ${n.y}L300 300`} strokeOpacity=".28" />
        ))}
      </g>
      <g fill="none" stroke="#e3b968" strokeWidth="3" strokeLinecap="round">
        <path d={diamond} pathLength="100" strokeDasharray="7 43" className="pulse" />
        <path d={square} pathLength="100" strokeDasharray="7 43" className="pulse pulse-back" />
        {nodes.map((n, i) => (
          <path
            key={n.label}
            d={`M${n.x} ${n.y}L300 300`}
            pathLength="100"
            strokeDasharray="10 190"
            className="spoke"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        ))}
      </g>
      <path d="M250 232h118v118l-18 18H232V250z" fill="#fff" />
      <image href="/kamora_logo.png" x="246" y="246" width="108" height="108" />
      {nodes.map((n) => (
        <a key={n.label} href={n.href} className="map-node">
          <path
            d={`M${n.x - 63} ${n.y - 27}h139v42l-12 12h-139v-42z`}
            strokeWidth="1.5"
          />
          <text x={n.x} y={n.y + 8} textAnchor="middle" fontSize="22" fontWeight="600">
            {n.label}
          </text>
        </a>
      ))}
    </svg>
  );
}
