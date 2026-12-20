import { CollaborateFooter } from '../components/CollaborateFooter'
import { FeatureProjects } from '../components/FeatureProjects'
import { HorizontalShowcase } from '../components/HorizontalShowcase'

export function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <HorizontalShowcase />
      <FeatureProjects />
      <CollaborateFooter />
    </main>
  )
}
