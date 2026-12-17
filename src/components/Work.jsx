import { featured, workbench } from '../data/content'
import { BenchProject, FeaturedProject } from './ProjectRow'

export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">Selected work</h2>
      {featured.map((project) => (
        <FeaturedProject key={project.id} project={project} />
      ))}
      <h3 className="bench-title">More from the workbench</h3>
      {workbench.map((project, i) => (
        <BenchProject key={project.id} project={project} last={i === workbench.length - 1} />
      ))}
    </section>
  )
}
