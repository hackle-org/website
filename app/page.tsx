import { About, Mission } from '@/components/hackle/about'
import { Challenges } from '@/components/hackle/challenges'
import { Community, Team } from '@/components/hackle/community'
import { Contact, Footer } from '@/components/hackle/contact-footer'
import { Faq } from '@/components/hackle/faq'
import { Hero } from '@/components/hackle/hero'
import { HowItWorks } from '@/components/hackle/how-it-works'
import { Nav } from '@/components/hackle/nav'
import { NextEdition } from '@/components/hackle/next-edition'
import { Participants } from '@/components/hackle/participants'
import { Prizes, Sponsors } from '@/components/hackle/prizes-sponsors'
import { Program } from '@/components/hackle/program'
import { ScrollFx } from '@/components/hackle/scroll-fx'

export default function Page() {
  return (
    <>
      <ScrollFx />
      <Nav />
      <main>
        <Hero />
        <About />
        <Mission />
        <NextEdition />
        <HowItWorks />
        <Challenges />
        <Participants />
        <Program />
        <Prizes />
        <Sponsors />
        <Community />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
