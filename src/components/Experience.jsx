import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <h2 id="experience-title" className="experience-title">Experience</h2>
      <ol className="roles">
        {experience.map((job) => (
          <li key={job.when} className={job.current ? 'current' : undefined}>
            <span className="role-when">{job.when}</span>
            <span className="role-name">
              {job.roleThenOrg ? <>{job.role} <span className="nowrap">{job.org}</span></> : job.role}
            </span>
            <span className="muted">
              {job.roleThenOrg ? job.note : <><span className="nowrap">{job.org}</span> · {job.note}</>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
