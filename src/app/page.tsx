import { Side } from '@/components/Side'
import { About, Awards, Education, Experience, Projects, Research } from '@/components/Sections'

export default function Page() {
  return (
    <div className="page">
      <Side />
      <main id="main">
        <About />
        <Experience />
        <Projects />
        <Research />
        <Education />
        <Awards />
      </main>
    </div>
  )
}
