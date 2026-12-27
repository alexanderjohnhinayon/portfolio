export default function CertificateCard({ c, onOpen }) {
  return (
    <button className="card ccard" onClick={onOpen}>
      <img src={c.img} alt={c.title} loading="lazy" />
      <div className="pbody"><h3>{c.title}</h3><p className="mono">{c.org} · {c.date}</p><p>{c.desc}</p></div>
    </button>
  )
}
