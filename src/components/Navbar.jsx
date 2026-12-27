import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data'
const links = [['home', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['company-tour', 'Company tour'], ['certificates', 'Certificates']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.5] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return (
    <header className="nav">
      <a href="#home" className="logo" onClick={() => setOpen(false)}>{profile.initials}</a>
      <nav className={open ? 'open' : ''}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={'nl' + (active === id ? ' active' : '')}>{label}</a>
        ))}
      </nav>
      <span className="status"><b />System online</span>
      <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
    </header>
  )
}
