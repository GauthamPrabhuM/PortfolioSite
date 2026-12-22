import { PERSON } from '@/lib/data'

export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <a className="foot_mail" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        <p>
          <a href={PERSON.resume} target="_blank" rel="noopener">Résumé</a>
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={PERSON.research}>Research</a>
          <span>Bengaluru, India</span>
        </p>
      </div>
    </footer>
  )
}
