import drawings from './drawings'

function MyPart({ text }) {
  if (!text) return null
  return (
    <p className="my-part"><em>My part:</em> {text}</p>
  )
}

export function FeaturedProject({ project }) {
  const Drawing = drawings[project.drawing]
  return (
    <article id={project.id} className={`project${project.lead ? ' lead' : ''}`}>
      <div className="project-text">
        <p className="label">{project.eyebrow}</p>
        <h3 className="project-title">{project.title}</h3>
        {project.tagline && <p className="tagline">{project.tagline}</p>}
        <p className="project-body">{project.body}</p>
        <MyPart text={project.myPart} />
        <div className="project-links">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} className="button button-line" target="_blank" rel="noopener noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
      <div className="panel"><Drawing /></div>
    </article>
  )
}

export function BenchProject({ project }) {
  const Drawing = drawings[project.drawing]
  return (
    <article id={project.id} className="project bench">
      <div className="project-text">
        <h4 className="project-title">
          <a href={project.href} target="_blank" rel="noopener noreferrer">{project.title} ↗</a>
        </h4>
        <p className="label">{project.label}</p>
        <p className="project-body">{project.body}</p>
        <MyPart text={project.myPart} />
      </div>
      <div className="panel"><Drawing /></div>
    </article>
  )
}
