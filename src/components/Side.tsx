'use client'
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react'
import { PERSON, SECTIONS } from '@/lib/data'
import { ThemeToggle } from './ThemeToggle'

const ICONS = {
  resume: 'M6 2h8l5 5v15H6V2Zm7 1.8V8h4.2M9 12.5h7M9 16h7',
  mail: 'M3 5.5h18v13H3v-13Zm.5.6 8.500 7 8.500-7',
}
const BRANDS = {
  github: 'M12 .5a11.500 11.500 0 0 0-3.640 22.410c.580.110.790-.250.790-.550v-2.100c-3.200.700-3.880-1.360-3.880-1.360-.520-1.330-1.280-1.680-1.280-1.680-1.040-.710.080-.700.080-.700 1.160.080 1.770 1.190 1.770 1.190 1.030 1.760 2.700 1.250 3.350.960.100-.750.400-1.250.730-1.540-2.550-.290-5.240-1.280-5.240-5.680 0-1.260.450-2.280 1.180-3.090-.120-.290-.510-1.460.110-3.040 0 0 .970-.310 3.160 1.180a10.900 10.900 0 0 1 5.760 0c2.190-1.490 3.150-1.180 3.150-1.180.630 1.580.230 2.750.110 3.040.740.810 1.180 1.830 1.180 3.090 0 4.410-2.690 5.380-5.260 5.670.410.360.780 1.060.780 2.130v3.160c0 .310.210.670.800.550A11.500 11.500 0 0 0 12 .5Z',
  linkedin: 'M20.500 2h-17A1.500 1.500 0 0 0 2 3.500v17A1.500 1.500 0 0 0 3.500 22h17a1.500 1.500 0 0 0 1.500-1.500v-17A1.500 1.500 0 0 0 20.500 2ZM8 19H5V9.500h3V19ZM6.500 8.200a1.740 1.740 0 1 1 0-3.480 1.740 1.740 0 0 1 0 3.480ZM19 19h-3v-4.700c0-1.130-.020-2.580-1.570-2.580s-1.810 1.230-1.810 2.500V19h-3V9.500h2.880v1.300h.040c.400-.760 1.380-1.560 2.840-1.560 3.040 0 3.600 2 3.600 4.600V19Z',
}

function Icon({ d, solid }: { d: string; solid?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} />
    </svg>
  )
}

export function Side() {
  const [here, setHere] = useState('about')
  const nav = useRef<HTMLElement>(null)

  // The current section is the last one whose heading has passed the upper third of the window.
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = SECTIONS.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e6) < window.innerHeight / 3)
      setHere(atEnd ? SECTIONS[SECTIONS.length - 1][0] : (passed[passed.length - 1] ?? SECTIONS[0])[0])
    }
    const queue = () => { frame ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  // On phones the links scroll sideways, so keep the current one in view.
  useEffect(() => {
    const box = nav.current
    const link = box?.querySelector<HTMLElement>('[aria-current]')
    if (box && link) box.scrollTo({ left: link.offsetLeft - (box.clientWidth - link.offsetWidth) / 2 })
  }, [here])

  return (
    <header className="side">
      <div className="who">
        <img src="/assets/gautham-trek.webp" alt="Gautham with a backpack on a mountain trail" width={760} height={650} fetchPriority="high" />
        <div>
          <h1>{PERSON.name}</h1>
          <p>Software Engineer II at Cisco</p>
          <p>Bengaluru, India</p>
        </div>
      </div>

      <ul className="reach">
        <li><a href={PERSON.resume} target="_blank" rel="noopener"><Icon d={ICONS.resume} />Résumé</a></li>
        <li><a href={`mailto:${PERSON.email}`}><Icon d={ICONS.mail} />Email</a></li>
        <li><a href={PERSON.github} target="_blank" rel="noopener noreferrer"><Icon d={BRANDS.github} solid />GitHub</a></li>
        <li><a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer"><Icon d={BRANDS.linkedin} solid />LinkedIn</a></li>
      </ul>

      <nav aria-label="Sections" ref={nav}>
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={here === id ? 'true' : undefined}>{label}</a>
        ))}
      </nav>

      <ThemeToggle />
    </header>
  )
}
