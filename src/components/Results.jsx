import { results } from '../data/content'

function ResultList({ items }) {
  return (
    <ul className="result-list">
      {items.map(([place, event]) => (
        <li key={event}>
          <span className="place">{place}</span>
          <span>{event}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Results() {
  const wins = results.hackathons.length + results.ideathons.length + results.competitive.length

  return (
    <section id="results" className="section" aria-labelledby="results-title">
      <div className="results-head">
        <h2 id="results-title" className="section-title">Results</h2>
        <p className="results-count">{wins} wins</p>
      </div>
      <div className="results-cols">
        <div className="results-col">
          <h3 className="results-group">Hackathons</h3>
          <ResultList items={results.hackathons} />
          <h3 className="results-group">Ideathons</h3>
          <ResultList items={results.ideathons} />
        </div>
        <div className="results-col">
          <h3 className="results-group">Competitive</h3>
          <ResultList items={results.competitive} />
        </div>
      </div>
      <div className="leadership">
        <h3 className="results-group">Leadership</h3>
        <p>
          {results.leadership.role} <span className="muted">· {results.leadership.note}</span>
        </p>
      </div>
    </section>
  )
}
