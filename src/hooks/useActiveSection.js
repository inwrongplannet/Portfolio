import { useEffect, useState } from 'react'

// Returns the id of the section being read: the last one whose top has passed
// 40% of the viewport. Empty while the hero is showing; the final section wins
// at the very bottom, because a short footer may never reach the 40% line.
export default function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      let current = ''
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= line) current = id
      }
      setActive(atBottom && window.scrollY > 0 ? ids[ids.length - 1] : current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
