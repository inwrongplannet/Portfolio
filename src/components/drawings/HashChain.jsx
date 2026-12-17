export default function HashChain() {
  return (
    <svg className="drawing" viewBox="0 0 240 150" role="img" aria-label="A hash chain of three ledger entries, vouch, loan and repay; each entry carries the previous entry's hash">
      <g transform="translate(0,-15)">
      <rect x="8" y="50" width="60" height="34" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <rect x="90" y="50" width="60" height="34" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <rect x="172" y="50" width="60" height="34" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.25" />
      <text x="38" y="72" fontSize="13" textAnchor="middle" fill="var(--ink)">vouch</text>
      <text x="120" y="72" fontSize="13" textAnchor="middle" fill="var(--ink)">loan</text>
      <text x="202" y="72" fontSize="13" textAnchor="middle" fill="var(--ink)">repay</text>
      <line className="pulse pulse-late" x1="90" y1="67" x2="70" y2="67" stroke="var(--accent)" strokeWidth="1.5" />
      <path className="pulse pulse-late" d="M76 63 L69 67 L76 71" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <line className="pulse" x1="172" y1="67" x2="152" y2="67" stroke="var(--accent)" strokeWidth="1.5" />
      <path className="pulse" d="M158 63 L151 67 L158 71" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="120" y="110" fontSize="12.5" fontStyle="italic" textAnchor="middle" fill="var(--muted)">each entry carries the</text>
      <text x="120" y="126" fontSize="12.5" fontStyle="italic" textAnchor="middle" fill="var(--muted)">previous entry's hash</text>
      </g>
    </svg>
  )
}
