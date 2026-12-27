import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data'
const cats = ['All', 'Web', 'Mobile']
export default function Projects() {
  const [f, setF] = useState('All')
  const list = f === 'All' ? projects : projects.filter(p => p.cat === f)
  return (
    <section className="wrap" id="projects">
      <h2 className="title"><span className="mono">MODULE 03</span>Projects</h2>
      <div className="filters">{cats.map(c => <button key={c} className={'chip' + (c === f ? ' on' : '')} onClick={() => setF(c)}>{c}</button>)}</div>
      <div className="grid3">{list.map(p => <ProjectCard key={p.id} p={p} />)}</div>
    </section>
  )
}
