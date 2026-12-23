/* eslint-disable @next/next/no-img-element */
import { FAULT_RUN, HOBBIES, LABS, PAPERS, PERSON, PROJECTS, ROLES, SCHOOLS, SKILLS, WINS } from '@/lib/data'
import { LogoRow, PicRow } from './Rows'

export function About() {
  return (
    <section id="about">
      <h2>About</h2>
      <p>
        I’m a software engineer at Cisco, where I build AI agents and the backend systems that run them.
        I also do research on graph learning with the MiCoSyS Lab at San José State University.
      </p>
      <p>
        I studied computer science at Manipal Institute of Technology.
        Outside work, I like scuba diving, trekking, quizzing and astronomy.
      </p>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <LogoRow logo="/assets/logos/cisco.png" name="Cisco" dates="2024 to now">
        {ROLES.map(r => (
          <div className="job" key={r.title}>
            <div className="line_up"><h4>{r.title}</h4><span>{r.dates}</span></div>
            <ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </LogoRow>
    </section>
  )
}

function FaultChart() {
  return (
    <div className="faults" role="img" aria-label={FAULT_RUN.map(r => `${r.agent}: ${r.correct} of 100 correct`).join('. ')}>
      {FAULT_RUN.map(r => (
        <div key={r.agent}>
          <span>{r.agent}<b>{r.correct}</b></span>
          <i style={{ width: `${r.correct}%` }} />
        </div>
      ))}
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {PROJECTS.map(p => <PicRow key={p.id} {...p}><FaultChart /></PicRow>)}
      <p className="more"><a href={`${PERSON.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">More projects on GitHub</a></p>
    </section>
  )
}

export function Research() {
  return (
    <section id="research">
      <h2>Research</h2>
      {LABS.map(l => <LogoRow key={l.name} {...l}><p>{l.topic}</p></LogoRow>)}
      <h3 className="sub">Selected papers</h3>
      {PAPERS.map(p => <PicRow key={p.id} {...p} />)}
      <p className="more">
        I have six published papers with 60+ citations. See <a href={PERSON.research}>all of them on my research site</a> or <a href={PERSON.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
      </p>
    </section>
  )
}

export function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      {SCHOOLS.map(s => <LogoRow key={s.name} {...s}>{s.topic && <p>{s.topic}</p>}</LogoRow>)}
    </section>
  )
}

export function Awards() {
  return (
    <section id="awards">
      <h2>Awards</h2>
      <dl className="pairs years">
        {WINS.map(w => <div key={w.text}><dt>{w.year}</dt><dd>{w.text}</dd></div>)}
      </dl>
      <h2 className="second">Skills</h2>
      <dl className="pairs">
        {SKILLS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}

export function Hobbies() {
  return (
    <section id="hobbies">
      <h2>Hobbies</h2>
      <div className="album">
        {HOBBIES.map(row => (
          <div key={row[0].id}>
            {row.map(p => (
              <figure key={p.id} className={`h_${p.id}`} style={{ flexGrow: p.w / p.h }}>
                <img src={`/assets/hobbies/${p.id}.webp`} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
