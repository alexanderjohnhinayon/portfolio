import { useEffect, useState } from 'react'
export default function BlueprintGrid() {
  const [p, setP] = useState({ x: -50, y: -50 })
  useEffect(() => {
    const m = e => setP({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', m)
    return () => window.removeEventListener('mousemove', m)
  }, [])
  return (
    <div className="bp-grid" aria-hidden="true">
      <i className="xh-v" style={{ left: p.x }} /><i className="xh-h" style={{ top: p.y }} />
      <span className="coord" style={{ left: p.x + 8, top: p.y + 8 }}>X:{p.x} Y:{p.y}</span>
    </div>
  )
}
