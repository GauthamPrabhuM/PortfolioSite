import { Hero } from '@/components/Hero'
import { Work } from '@/components/Work'
import { Projects } from '@/components/Projects'
import { Research } from '@/components/Research'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero />
        <Work />
        <Projects />
        <Research />
      </main>
      <Footer />
    </>
  )
}
