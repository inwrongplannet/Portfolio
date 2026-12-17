export default function RagLoop() {
  return (
    <svg className="drawing" viewBox="0 0 240 150" role="img" aria-label="A question goes to retrieval over your documents, then the answer streams back">
      <g transform="translate(2,-5)">
      <text x="34" y="44" fontSize="13" textAnchor="middle" fill="var(--ink)">question</text>
      <text x="120" y="44" fontSize="13" textAnchor="middle" fill="var(--ink)">retrieve</text>
      <text x="206" y="44" fontSize="13" textAnchor="middle" fill="var(--ink)">answer</text>
      <circle cx="34" cy="62" r="4" fill="var(--ink)" />
      <circle cx="120" cy="62" r="4" fill="var(--ink)" />
      <circle cx="206" cy="62" r="4" fill="var(--ink)" />
      <line x1="40" y1="62" x2="112" y2="62" stroke="var(--ink)" strokeWidth="1.25" />
      <path d="M106 58 L113 62 L106 66" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <line className="flow" x1="126" y1="62" x2="198" y2="62" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M192 58 L199 62 L192 66" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="162" y="80" fontSize="12.5" fontStyle="italic" textAnchor="middle" fill="var(--accent)">streamed</text>
      <line x1="120" y1="66" x2="120" y2="84" stroke="var(--muted)" strokeWidth="1" />
      <line x1="104" y1="88" x2="136" y2="88" stroke="var(--muted)" strokeWidth="1.25" />
      <line x1="104" y1="94" x2="136" y2="94" stroke="var(--muted)" strokeWidth="1.25" />
      <line x1="104" y1="100" x2="136" y2="100" stroke="var(--muted)" strokeWidth="1.25" />
      <text x="120" y="120" fontSize="12.5" fontStyle="italic" textAnchor="middle" fill="var(--muted)">your documents</text>
      <circle className="motion" r="2.5" fill="var(--accent)">
        <animateMotion dur="3.2s" repeatCount="indefinite" path="M40 62 L198 62" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="3.2s" repeatCount="indefinite" />
      </circle>
      </g>
    </svg>
  )
}
