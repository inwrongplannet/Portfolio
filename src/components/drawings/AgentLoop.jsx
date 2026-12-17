export default function AgentLoop() {
  return (
    <svg className="drawing" viewBox="0 0 240 150" role="img" aria-label="A strategist agent and a critic agent loop until a finding is verified">
      <g transform="translate(0,-3)">
      <circle cx="62" cy="70" r="32" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <circle cx="178" cy="70" r="32" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <text x="62" y="74" fontSize="13" textAnchor="middle" fill="var(--ink)">strategist</text>
      <text x="178" y="74" fontSize="13" textAnchor="middle" fill="var(--ink)">critic</text>
      <path d="M86 50 Q120 26 154 50" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <path d="M146 47 L154 50 L149 57" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <path d="M154 90 Q120 114 86 90" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <path d="M94 93 L86 90 L91 83" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="120" y="28" fontSize="12.5" fontStyle="italic" textAnchor="middle" fill="var(--muted)">finding</text>
      <text x="120" y="134" fontSize="12.5" fontStyle="italic" textAnchor="middle" fill="var(--accent)">loops until verified</text>
      <circle className="motion" r="2.5" fill="var(--ink)">
        <animateMotion dur="4s" repeatCount="indefinite" path="M86 50 Q120 26 154 50" keyPoints="0;1;1" keyTimes="0;0.45;1" calcMode="linear" />
        <animate attributeName="opacity" values="1;0" keyTimes="0;0.45" dur="4s" repeatCount="indefinite" calcMode="discrete" />
      </circle>
      <circle className="motion" r="2.5" fill="var(--accent)">
        <animateMotion dur="4s" repeatCount="indefinite" path="M154 90 Q120 114 86 90" keyPoints="0;0;1;1" keyTimes="0;0.5;0.95;1" calcMode="linear" />
        <animate attributeName="opacity" values="0;1;0" keyTimes="0;0.5;0.95" dur="4s" repeatCount="indefinite" calcMode="discrete" />
      </circle>
      </g>
    </svg>
  )
}
