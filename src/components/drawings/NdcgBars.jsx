export default function NdcgBars() {
  return (
    <svg className="drawing" viewBox="0 0 240 150" role="img" aria-label="NDCG at 10: PPO 0.097, random 0.079, popularity 0.297. PPO beats random with p 0.017; popularity still wins">
      <g transform="translate(5,0)">
      <text x="0" y="22" fontSize="12.5" fontStyle="italic" fill="var(--muted)">NDCG@10, 750 test sessions</text>
      <text x="0" y="52" fontSize="13" fill="var(--ink)">PPO</text>
      <rect className="grow" x="80" y="44" width="49" height="8" fill="var(--accent)" />
      <text x="135" y="52" fontSize="12.5" fill="var(--muted)">0.097</text>
      <text x="0" y="80" fontSize="13" fill="var(--muted)">random</text>
      <rect x="80" y="72" width="40" height="8" fill="var(--muted)" />
      <text x="126" y="80" fontSize="12.5" fill="var(--muted)">0.079</text>
      <text x="0" y="108" fontSize="13" fill="var(--muted)">popularity</text>
      <rect x="80.5" y="100.5" width="149" height="7" fill="none" stroke="var(--muted)" strokeWidth="1" />
      <text x="196" y="96" fontSize="12.5" fill="var(--muted)">0.297</text>
      <text x="0" y="136" fontSize="12.5" fontStyle="italic" fill="var(--muted)">beats random, p = 0.017</text>
      </g>
    </svg>
  )
}
