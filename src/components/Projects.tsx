/* eslint-disable @next/next/no-img-element */
import { FAULT_RUN, PERSON, PROJECTS } from '@/lib/data'

function FaultChart() {
  return (
    <div className="faults">
      <p>100 tasks, with tools failing at random</p>
      {FAULT_RUN.map(r => (
        <div key={r.agent}>
          <span>{r.agent}</span>
          <div
            className="faults_bar"
            role="img"
            aria-label={`${r.agent}: ${r.correct} correct, ${r.wrong} wrong without warning, ${r.failed} failed with an error`}
          >
            <i className="ok" style={{ flexGrow: r.correct }}>{r.correct}</i>
            {r.wrong > 0 && <i className="bad" style={{ flexGrow: r.wrong }}>{r.wrong}</i>}
            {r.failed > 0 && <i className="err" style={{ flexGrow: r.failed }}>{r.failed > 5 ? r.failed : ''}</i>}
          </div>
        </div>
      ))}
      <ul>
        <li><i className="ok" />Correct</li>
        <li><i className="bad" />Wrong, no warning</li>
        <li><i className="err" />Failed with an error</li>
      </ul>
    </div>
  )
}

export function Projects() {
  return (
    <section className="wrap section" id="projects">
      <h2>Projects</h2>
      <div className="two">
        {PROJECTS.map(p => (
          <article key={p.id} className={`card ${p.id === 'sdc' ? 'split ' : ''}p_${p.id}`}>
            <a className="shot" href={p.links[0].href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              {p.image ? (
                <img src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} loading="lazy" />
              ) : (
                <FaultChart />
              )}
            </a>
            <div className="card_text">
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <p className="p_links">
                {p.links.map(l => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: ${l.label}`}>{l.label}</a>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="grid_more"><a href={`${PERSON.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">More on GitHub</a></p>
    </section>
  )
}
