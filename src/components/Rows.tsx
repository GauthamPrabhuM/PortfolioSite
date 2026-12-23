/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'

/** Logo on the left, name, role and dates on the right. */
export function LogoRow({ logo, name, role, dates, children }: { logo: string; name: string; role?: string; dates: string; children?: ReactNode }) {
  return (
    <article className="logo_row">
      <span className="logo"><img src={logo} alt="" loading="lazy" /></span>
      <div>
        <div className="line_up"><h3>{name}</h3><span>{dates}</span></div>
        {role && <p className="role">{role}</p>}
        {children}
      </div>
    </article>
  )
}

type Pic = { src: string; w: number; h: number; alt: string }
type Link = { label: string; href: string }

/** Picture on the left, title, one line and links on the right. */
export function PicRow({ id, name, meta, line, image, links, children }: { id: string; name: string; meta: string; line: string; image?: Pic; links: Link[]; children?: ReactNode }) {
  return (
    <article className={`pic_row r_${id}`}>
      {image ? (
        <a className="pic" href={links[0].href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={image.src} alt={image.alt} width={image.w} height={image.h} loading="lazy" />
        </a>
      ) : (
        <div className="pic">{children}</div>
      )}
      <div>
        <h3>{name}</h3>
        <p className="role">{meta}</p>
        <p>{line}</p>
        <p className="links">
          {links.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}: ${name}`}>{l.label}</a>
          ))}
        </p>
      </div>
    </article>
  )
}
