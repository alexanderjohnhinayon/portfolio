import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from '../components/Modal'
import TourCard from '../components/TourCard'
import Reveal from '../components/Reveal'
import { tours } from '../data'
export default function CompanyTour() {
  const [img, setImg] = useState(null)
  const [galleryPaused, setGalleryPaused] = useState(false)
  const galleryRef = useRef(null)
  const scrollGallery = direction => {
    if (galleryRef.current) galleryRef.current.scrollBy({ left: direction * 320, behavior: 'smooth' })
  }
  useEffect(() => {
    if (galleryPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      const gallery = galleryRef.current
      if (!gallery) return
      const maxScroll = gallery.scrollWidth - gallery.clientWidth
      if (gallery.scrollLeft >= maxScroll - 2) {
        gallery.scrollTo({ left: 0, behavior: 'smooth' })
        return
      }
      const galleryLeft = gallery.getBoundingClientRect().left
      const next = Array.from(gallery.children).find(item => item.getBoundingClientRect().left > galleryLeft + 8)
      const distance = next ? next.getBoundingClientRect().left - galleryLeft : 0
      gallery.scrollTo({ left: Math.min(gallery.scrollLeft + distance, maxScroll), behavior: 'smooth' })
    }, 2000)
    return () => window.clearInterval(timer)
  }, [galleryPaused])
  return (
    <section className="wrap" id="company-tour">
      <h2 className="title"><span className="mono">MODULE 04</span>Company tour</h2>
      <div className="gallery-controls" onMouseEnter={() => setGalleryPaused(true)} onMouseLeave={() => setGalleryPaused(false)} onFocus={() => setGalleryPaused(true)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setGalleryPaused(false)
      }}>
        <button className="icon-btn" onClick={() => scrollGallery(-1)} aria-label="Scroll gallery left"><ChevronLeft size={18} /></button>
        <button className="icon-btn" onClick={() => scrollGallery(1)} aria-label="Scroll gallery right"><ChevronRight size={18} /></button>
      </div>
      <div className="timeline" ref={galleryRef} onMouseEnter={() => setGalleryPaused(true)} onMouseLeave={() => setGalleryPaused(false)} onFocus={() => setGalleryPaused(true)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setGalleryPaused(false)
      }}>{tours.map(t => <Reveal key={t.id} className="tl-item"><TourCard t={t} onImage={(src, name) => setImg({ src, name })} /></Reveal>)}</div>
      {img && <Modal onClose={() => setImg(null)}><img src={img.src} alt={img.name} /><p className="mbody mono">{img.name}</p></Modal>}
    </section>
  )
}
