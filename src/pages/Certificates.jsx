import { useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from '../components/Modal'
import CertificateCard from '../components/CertificateCard'
import { certificates as certs } from '../data'
export default function Certificates() {
  const [i, setI] = useState(null)
  const prev = useCallback(() => setI(n => (n === null ? n : (n - 1 + certs.length) % certs.length)), [])
  const next = useCallback(() => setI(n => (n === null ? n : (n + 1) % certs.length)), [])
  const close = useCallback(() => setI(null), [])
  return (
    <section className="wrap" id="certificates">
      <h2 className="title"><span className="mono">MODULE 05</span>Certificates</h2>
      <div className="grid3">{certs.map((c, n) => <CertificateCard key={c.id} c={c} onOpen={() => setI(n)} />)}</div>
      {i !== null && (
        <Modal onClose={close} onPrev={prev} onNext={next}>
          <img src={certs[i].img} alt={certs[i].title} />
          <div className="mbody"><h3>{certs[i].title}</h3><p className="mono">{certs[i].org} · {certs[i].date}</p><p>{certs[i].desc}</p>
            <div className="row"><button className="icon-btn" onClick={prev} aria-label="Previous"><ChevronLeft size={18} /></button>
              <span className="mono">{i + 1} / {certs.length}</span>
              <button className="icon-btn" onClick={next} aria-label="Next"><ChevronRight size={18} /></button></div></div>
        </Modal>
      )}
    </section>
  )
}
