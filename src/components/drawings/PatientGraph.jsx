export default function PatientGraph() {
  return (
    <svg className="drawing" viewBox="0 0 240 150" role="img" aria-label="A patient knowledge graph linking a patient to conditions, medications, encounters and providers">
      <g transform="translate(-1,0)">
      <line x1="120" y1="75" x2="44" y2="38" stroke="var(--rule)" strokeWidth="1.25" />
      <line x1="120" y1="75" x2="196" y2="38" stroke="var(--rule)" strokeWidth="1.25" />
      <line x1="120" y1="75" x2="44" y2="112" stroke="var(--rule)" strokeWidth="1.25" />
      <line x1="120" y1="75" x2="196" y2="112" stroke="var(--rule)" strokeWidth="1.25" />
      <circle className="motion" r="1.8" fill="var(--muted)" opacity="0">
        <animateMotion dur="2.4s" begin="0.0s" repeatCount="indefinite" path="M120 75 L44 38" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.75;1" dur="2.4s" begin="0.0s" repeatCount="indefinite" />
      </circle>
      <circle className="motion" r="1.8" fill="var(--muted)" opacity="0">
        <animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite" path="M120 75 L196 38" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.75;1" dur="2.4s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle className="motion" r="1.8" fill="var(--muted)" opacity="0">
        <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M120 75 L196 112" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.75;1" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
      </circle>
      <circle className="motion" r="1.8" fill="var(--muted)" opacity="0">
        <animateMotion dur="2.4s" begin="1.7999999999999998s" repeatCount="indefinite" path="M120 75 L44 112" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.75;1" dur="2.4s" begin="1.7999999999999998s" repeatCount="indefinite" />
      </circle>
      <circle cx="120" cy="75" r="5" fill="var(--ink)" />
      <circle cx="44" cy="38" r="3.5" fill="var(--bg)" stroke="var(--muted)" strokeWidth="1.25" />
      <circle cx="196" cy="38" r="3.5" fill="var(--bg)" stroke="var(--muted)" strokeWidth="1.25" />
      <circle cx="44" cy="112" r="3.5" fill="var(--bg)" stroke="var(--muted)" strokeWidth="1.25" />
      <circle cx="196" cy="112" r="3.5" fill="var(--bg)" stroke="var(--muted)" strokeWidth="1.25" />
      <text x="120" y="98" fontSize="13" textAnchor="middle" fill="var(--ink)" stroke="var(--bg)" strokeWidth="5" paintOrder="stroke">patient</text>
      <text x="44" y="24" fontSize="12.5" textAnchor="middle" fill="var(--muted)">condition</text>
      <text x="196" y="24" fontSize="12.5" textAnchor="middle" fill="var(--muted)">medication</text>
      <text x="44" y="134" fontSize="12.5" textAnchor="middle" fill="var(--muted)">encounter</text>
      <text x="196" y="134" fontSize="12.5" textAnchor="middle" fill="var(--muted)">provider</text>
      </g>
    </svg>
  )
}
