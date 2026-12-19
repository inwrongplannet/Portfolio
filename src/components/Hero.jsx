import { intro, links, systemCells } from '../data/content'

function SystemGrid() {
  return (
    <figure className="system">
      <ol className="system-grid" aria-label="Parts of an AI system I build, around the model">
        {systemCells.map((cell, i) =>
          cell ? (
            <li key={cell.label}>
              <a href={cell.href}>
                <span className="system-label">{cell.label}</span>
                <span className="system-tool">
                  {cell.tool.split(' · ').map((tool) => (
                    <span key={tool} className="tool-item">{tool}</span>
                  ))}
                </span>
              </a>
            </li>
          ) : (
            <li key={`model-${i}`} className="system-model">the model</li>
          ),
        )}
      </ol>
      <figcaption className="caption">
        The model is one box. The work is everything around it; each part links to where I built it.
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-text">
        <p className="intro">{intro}</p>
        <p className="motto">
          Systems <span className="motto-gt">&gt;</span> models.<br /><em>Always.</em>
        </p>
        <p className="hero-sub">
          A model is one box on the diagram. I'm a final-year CS student learning to build the rest: the APIs,
          queues, retrieval and storage that make it worth using.
        </p>
        <div className="hero-actions">
          <a href="#work" className="button button-solid">See the work</a>
          <a href={links.email} className="button button-line">Say hello</a>
        </div>
      </div>
      <SystemGrid />
    </section>
  )
}
