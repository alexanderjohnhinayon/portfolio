import { ChevronDown } from 'lucide-react'
import Button from '../components/Button'
import { profile } from '../data'
import profileImage from '../assets/images/1.jpg'
import About from './About'
import Projects from './Projects'
import CompanyTour from './CompanyTour'
import Certificates from './Certificates'
export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-text">
          <p className="mono label">Personal portfolio / System 001</p>
          <h1>Designing.<br />Developing.<br />Innovating.</h1>
          <p className="lead">Hi, I'm {profile.name}, an aspiring IT professional and developer.</p>
          <p>I build clean, responsive web apps and enjoy turning rough ideas into working interfaces. Currently sharpening my skills in programming and web development.</p>
          <div className="row"><Button to="#projects">Explore my work</Button><Button to="#about" ghost>About me</Button></div>
        </div>
        <aside className="hero-side">
          <div className="frame"><img src={profileImage} alt="Profile placeholder" /><i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" /></div>
          <dl className="panel mono">
            <div><dt>Location</dt><dd>{profile.location}</dd></div>
            <div><dt>Focus</dt><dd>{profile.focus}</dd></div>
            <div><dt>Status</dt><dd className="ok">{profile.status}</dd></div>
          </dl>
        </aside>
        <a className="scroll mono" href="#about" aria-label="Scroll to About"><ChevronDown size={18} />Scroll</a>
      </section>
      <About />
      <Projects />
      <CompanyTour />
      <Certificates />
    </>
  )
}
