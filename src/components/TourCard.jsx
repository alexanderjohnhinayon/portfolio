import { MapPin } from 'lucide-react'
export default function TourCard({ t, onImage }) {
  return (
    <article className="card tour">
      <div className="thead">
        <div><h3>{t.company}</h3>
          <p className="mono"><MapPin size={13} /> {t.location}</p></div>
      </div>
      <div className="gallery">{t.gallery.map((g, i) => (
        <button key={i} onClick={() => onImage(g, t.company)} aria-label={`Expand ${t.company} photo`}><img src={g} alt={`${t.company} in ${t.location}`} loading="lazy" /></button>))}</div>
    </article>
  )
}
