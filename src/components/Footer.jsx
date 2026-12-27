import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { profile } from '../data'
export default function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const s = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', s)
    return () => window.removeEventListener('scroll', s)
  }, [])
  return (
    <footer className="footer">
      <span className="mono">© {new Date().getFullYear()} {profile.name} </span>
      {show && <button className="icon-btn top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>}
    </footer>
  )
}
