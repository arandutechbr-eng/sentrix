import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { Hero } from '../components/hero/Hero'
import { ProblemSection } from '../components/problem/ProblemSection'
import { SolutionSection } from '../components/solution/SolutionSection'
import { ProductsSection } from '../components/products/ProductsSection'
import { EquipmentSection } from '../components/equipment/EquipmentSection'
import { DashboardPreview } from '../components/dashboard/DashboardPreview'
import { MobileMockup } from '../components/mobile/MobileMockup'
import { SectorsSection } from '../components/sectors/SectorsSection'
import { AISection } from '../components/ai/AISection'
import { DifferentialsSection } from '../components/differentials/DifferentialsSection'
import { RoadmapSection } from '../components/roadmap/RoadmapSection'
import { ContactSection } from '../components/contact/ContactSection'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <ProductsSection />
        <EquipmentSection />
        <DashboardPreview />
        <MobileMockup />
        <SectorsSection />
        <AISection />
        <DifferentialsSection />
        <RoadmapSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
