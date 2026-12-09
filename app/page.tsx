import { HeroSection } from "@/components/hero-section"
import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"
import { CollaboratorsSection } from "@/components/collaborators-section"
import { FaqSection } from "@/components/faq-section"

import { SiteFooter } from "@/components/colophon-section"
import { SideNav } from "@/components/side-nav"

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <SideNav />
      <div className="grid-bg fixed inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10">
        <main>
          <HeroSection />
          <SignalsSection />
          <WorkSection />
          <PrinciplesSection />
          <CollaboratorsSection />
          <FaqSection />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
