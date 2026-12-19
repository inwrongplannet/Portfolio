import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">About</h2>
      <img src="/Photo_Abhishek.jpeg" alt="Abhishek Muralidharan" className="portrait" width="240" height="300" loading="lazy" />
      <div className="about-text">
        <p>{about.body}</p>
      </div>
      <dl className="facts">
        {about.facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
