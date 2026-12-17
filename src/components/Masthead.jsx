import useTheme from '../hooks/useTheme'
import { links, nav, status } from '../data/content'

/* global __BUILD_DATE__ */
const updated = new Date(__BUILD_DATE__).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function Masthead() {
  const { theme, toggleTheme } = useTheme()
  const night = theme === 'night'

  return (
    <header className="masthead">
      <div className="masthead-bar">
        <span className="dateline tap">Bengaluru · updated {updated}</span>
        <nav className="masthead-nav" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="tap nav-sections">{item.label}</a>
          ))}
          <button type="button" className="theme-toggle" aria-pressed={night} onClick={toggleTheme}>
            <span className="toggle-long">Night edition</span>
            <span className="toggle-short">Night</span>
          </button>
          <a href={links.resume} className="tap resume-link masthead-resume" target="_blank" rel="noopener noreferrer">Résumé ↗</a>
        </nav>
      </div>
      <h1 className="name">Abhishek Muralidharan</h1>
      <ul className="status">
        {status.map((item) => <li key={item}>{item}</li>)}
        <li><a href="#contact">Open to what's next →</a></li>
      </ul>
    </header>
  )
}
