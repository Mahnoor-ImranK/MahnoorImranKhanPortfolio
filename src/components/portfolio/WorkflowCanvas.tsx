import { motion } from "framer-motion";

const nodes = [
  { id: "trigger", x: 60, y: 80, label: "Trigger", icon: "⚡" },
  { id: "ai", x: 260, y: 40, label: "AI Agent", icon: "🧠" },
  { id: "crm", x: 260, y: 160, label: "CRM", icon: "📊" },
  { id: "voice", x: 460, y: 100, label: "Voice AI", icon: "🎙" },
  { id: "out", x: 640, y: 100, label: "Delivered", icon: "✓" },
];

const links: Array<[string, string]> = [
  ["trigger", "ai"],
  ["trigger", "crm"],
  ["ai", "voice"],
  ["crm", "voice"],
  ["voice", "out"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function WorkflowCanvas() {
  return (
    <div className="relative w-full aspect-[7/3] max-w-3xl mx-auto">
      <svg viewBox="0 0 720 240" className="w-full h-full">
        <defs>
          <linearGradient id="line" x1="0" x2="1">
            <stop offset="0%" stopColor="#0077B6" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#48CAE4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#CAF0F8" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="nodeGlow">
            <stop offset="0%" stopColor="#48CAE4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0077B6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {links.map(([a, b], i) => {
          const A = byId[a];
          const B = byId[b];
          const mx = (A.x + B.x) / 2;
          const d = `M ${A.x} ${A.y} C ${mx} ${A.y}, ${mx} ${B.y}, ${B.x} ${B.y}`;
          return (
            <g key={i}>
              <path d={d} stroke="url(#line)" strokeWidth="2" fill="none" opacity="0.6" />
              <path
                d={d}
                stroke="#CAF0F8"
                strokeWidth="1.5"
                fill="none"
                className="animate-flow-dash"
                opacity="0.9"
              />
            </g>
          );
        })}

        {nodes.map((n, i) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="34" fill="url(#nodeGlow)" className="animate-pulse-node" />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="22"
              fill="#03045E"
              stroke="#48CAE4"
              strokeWidth="1.5"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.15, type: "spring" }}
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fontSize="14"
              fill="#CAF0F8"
            >
              {n.icon}
            </text>
            <text
              x={n.x}
              y={n.y + 46}
              textAnchor="middle"
              fontSize="10"
              fill="#94a9c9"
              fontFamily="Inter"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
