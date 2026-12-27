import Reveal from '../components/Reveal'
import { skills, education, interests, goals, profile } from '../data'
import profileImage from '../assets/images/1.jpg'
export default function About() {
  return (
    <section className="wrap" id="about">
      <h2 className="title"><span className="mono">MODULE 02</span>About</h2>
      <Reveal className="about-top card">
        <img src={profileImage} alt="Profile placeholder" />
        <div className="about-copy">
          <h3>{profile.name}</h3>
          <p>Hello! I'm an aspiring IT professional currently pursuing a Bachelor of Science in Information Technology as a third-year college student.</p>
          <p>I have a growing interest in web development, programming, and exploring how technology can solve real-world problems. Throughout my academic journey, I've been developing my technical skills through hands-on projects, experimenting with different tools and technologies, and continuously learning new concepts.</p>
          <p>I believe that becoming a skilled developer is a continuous process of learning, building, making mistakes, and improving. I'm always open to opportunities that allow me to expand my knowledge, collaborate with others, and gain valuable experience in the IT industry.</p>
        </div>
      </Reveal>
      <div className="grid2">
        {skills.map(g => (
          <Reveal key={g.group} className="card box"><h3 className="mono">{g.group}</h3>
            {g.items.map(([n, v]) => (
              <div key={n} className="bar"><div className="mono"><span>{n}</span><span>{v}%</span></div><div className="track"><i style={{ '--w': v + '%' }} /></div></div>
            ))}</Reveal>
        ))}
        <Reveal className="card box"><h3 className="mono">Education</h3>
          {education.map(e => <p key={e.school}><b>{e.degree}</b><br />{e.school} <span className="mono dim">{e.years}</span></p>)}</Reveal>
        <Reveal className="card box"><h3 className="mono">Interests</h3><div className="chips">{interests.map(i => <span key={i}>{i}</span>)}</div>
          <h3 className="mono" style={{ marginTop: 20 }}>Career goal</h3><p>{goals}</p></Reveal>
      </div>
    </section>
  )
}
