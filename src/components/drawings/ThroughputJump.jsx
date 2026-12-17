export default function ThroughputJump() {
  return (
    <svg className="drawing" viewBox="0 0 240 150" role="img" aria-label="Redirect throughput rose from about 50 to 485 requests per second at 500 simulated users">
      <g transform="translate(20,-2)">
      <text x="0" y="40" fontSize="26" fill="var(--ink)">50 → 485</text>
      <text x="0" y="58" fontSize="12.5" fontStyle="italic" fill="var(--muted)">req/s at 500 simulated users</text>
      <line x1="0" y1="78" x2="0" y2="124" stroke="var(--rule)" strokeWidth="1" />
      <rect x="0" y="84" width="21" height="8" fill="var(--muted)" />
      <text x="28" y="92" fontSize="12.5" fill="var(--muted)">first run</text>
      <rect className="grow" x="0" y="106" width="200" height="8" fill="var(--accent)" />
      <text x="0" y="134" fontSize="12.5" fill="var(--muted)">after Redis batching, async workers</text>
      </g>
    </svg>
  )
}
