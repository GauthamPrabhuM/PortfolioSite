/* eslint-disable @next/next/no-img-element */
import { LABS, PERSON, TECH, WINS } from '@/lib/data'

export function Research() {
  return (
    <>
      <section className="wrap section" id="research">
        <h2>Research</h2>
        <div className="card research">
          <div>
            <p className="big">Six published papers with 60+ citations</p>
            <a className="btn" href={PERSON.research}>Visit my research site</a>
          </div>
          <ul>
            {LABS.map(l => (
              <li key={l.name}>
                <span className="logo"><img src={l.logo} alt="" /></span>
                <div>
                  <h3>{l.name}</h3>
                  <p>{l.topic}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section about" id="about">
        <div>
          <h2>Education</h2>
          <div className="degree">
            <span className="logo"><img src="/assets/logos/mit.png" alt="" /></span>
            <p>
            <b>B.Tech in Computer Science and Engineering</b>
            Manipal Institute of Technology, 2020 to 2024
            <br />
            CGPA 8.91/10, minor in Big Data Analytics
            </p>
          </div>
        </div>
        <div>
          <h2>Highlights</h2>
          <ul className="wins">
            {WINS.map(w => (
              <li key={w.text}><span>{w.year}</span>{w.text}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section tech" id="tools">
        <h2>Tools I use</h2>
        <ul>
          {TECH.map(([icon, name]) => (
            <li key={icon}><img src={`/assets/tech/${icon}.svg`} alt="" width={30} height={30} loading="lazy" />{name}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
