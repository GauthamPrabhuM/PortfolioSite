/* eslint-disable @next/next/no-img-element */
import { PERSON } from '@/lib/data'
import { ThemeToggle } from './ThemeToggle'

export function Hero() {
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a href="#top" className="bar_name">Gautham<span> Manuru Prabhu</span></a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#research">Research</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <section className="wrap hero" id="top">
        <div>
          <h1>Gautham Manuru Prabhu</h1>
          <p className="lead">I’m a software engineer at Cisco. I build AI agents and the backend systems that run them.</p>
          <div className="actions">
            <a className="btn" href={PERSON.resume} target="_blank" rel="noopener">Résumé</a>
            <a className="btn btn_line" href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn btn_line" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn btn_line" href={`mailto:${PERSON.email}`}>Email</a>
          </div>
        </div>
        <img src="/assets/gautham-portrait.webp" alt={PERSON.name} width={1080} height={1200} fetchPriority="high" />
      </section>
    </>
  )
}
