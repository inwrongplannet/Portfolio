import { useEffect, useRef, useState } from 'react'
import useActiveSection from '../hooks/useActiveSection'
import useTheme from '../hooks/useTheme'
import { links, nav } from '../data/content'

const sectionIds = nav.map((item) => item.href.slice(1))

function ThemeIcon({ night }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      {night ? (
        <>
          <circle cx="10" cy="10" r="3.6" fill="currentColor" />
          <path
            d="M10 1.5V4M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.8 1.8M14.2 14.2 16 16M16 4l-1.8 1.8M5.8 14.2 4 16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      ) : (
        <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7z" fill="currentColor" />
      )}
    </svg>
  )
}

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const night = theme === 'night'
  const themeLabel = night ? 'Switch to day' : 'Switch to night'
  const active = useActiveSection(sectionIds)

  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButtonRef.current?.focus()
    }
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const sectionLinks = nav.map((item) => (
    <a
      key={item.href}
      href={item.href}
      aria-current={active === item.href.slice(1) ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {item.label}
    </a>
  ))

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-bar">
        <h1 className="site-name"><a href="#top">Abhishek Muralidharan</a></h1>
        <nav className="header-links" aria-label="Sections">{sectionLinks}</nav>
        <button type="button" className="icon-button header-theme" aria-label={themeLabel} onClick={toggleTheme}>
          <ThemeIcon night={night} />
        </button>
        <a href={links.resume} className="button button-solid header-resume" target="_blank" rel="noopener noreferrer">Résumé</a>
        <button
          type="button"
          ref={menuButtonRef}
          className="icon-button menu-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d={open ? 'M5 5l12 12M17 5 5 17' : 'M3 7h16M3 15h16'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div id="site-menu" className="site-menu" hidden={!open}>
        <nav aria-label="Menu">{sectionLinks}</nav>
        <a href={links.resume} className="menu-resume" target="_blank" rel="noopener noreferrer">Résumé</a>
        <button type="button" className="menu-theme" onClick={toggleTheme}>
          {themeLabel} <ThemeIcon night={night} />
        </button>
      </div>
    </header>
  )
}
