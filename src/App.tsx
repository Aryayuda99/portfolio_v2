import { FeatureProjects } from './components/FeatureProjects'
import { HorizontalShowcase } from './components/HorizontalShowcase'
import { Navbar } from './components/Navbar'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export function App() {
  useSmoothScroll()

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Navbar />
      <main>
        <HorizontalShowcase />
        <FeatureProjects />
      </main>
    </div>
  )
}

export default App
