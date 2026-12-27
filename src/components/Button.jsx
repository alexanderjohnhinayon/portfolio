import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
export default function Button({ to, href, onClick, children, ghost, icon = true }) {
  const cls = 'btn' + (ghost ? ' ghost' : '')
  const inner = <>{children}{icon && <ArrowRight size={16} className="arr" />}</>
  if (to && to.startsWith('#')) return <a href={to} className={cls}>{inner}</a>
  if (to) return <Link to={to} className={cls}>{inner}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
  return <button type="button" onClick={onClick} className={cls}>{inner}</button>
}
