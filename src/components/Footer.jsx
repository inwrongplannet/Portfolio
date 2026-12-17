import { links } from '../data/content'

const profiles = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'LeetCode', href: links.leetcode },
]

export default function Footer() {
  return (
    <footer id="contact" className="footer" aria-labelledby="contact-title">
      <div className="footer-main">
        <div className="footer-text">
          <h2 id="contact-title" className="footer-title">Let's build something useful.</h2>
          <p>
            I'm interning now and exploring what comes next. If you're building something where clear thinking matters
            as much as the stack, I'd like to hear about it.
          </p>
        </div>
        <nav className="footer-links" aria-label="Contact and profiles">
          <a href={links.email}>
            {links.emailText} <span aria-hidden="true">→</span>
          </a>
          {profiles.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer">
              {p.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
      <p className="colophon">
        Set in Newsreader and IBM Plex Mono. Built with React 19 + Vite. © {new Date().getFullYear()} Abhishek Muralidharan.
      </p>
    </footer>
  )
}
