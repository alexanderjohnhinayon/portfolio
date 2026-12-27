export default function ProjectCard({ p }) {
  return (
    <article className="card pcard">
      <img src={p.img} alt={p.title} loading="lazy" />
      <div className="pbody">
        <span className="mono tag">PROJECT_{String(p.id).padStart(3, '0')}</span>
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="chips">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
      </div>
    </article>
  )
}
