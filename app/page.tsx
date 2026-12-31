import { About, Mission } from '@/components/hackle/about'
import { Challenges } from '@/components/hackle/challenges'
import { Team } from '@/components/hackle/community'
import { Contact, Footer } from '@/components/hackle/contact-footer'
import { Faq } from '@/components/hackle/faq'
import { Hero } from '@/components/hackle/hero'
import { HowItWorks } from '@/components/hackle/how-it-works'
import { Nav } from '@/components/hackle/nav'
import { NextEdition } from '@/components/hackle/next-edition'
import { Participants } from '@/components/hackle/participants'
import { Sponsors } from '@/components/hackle/sponsors'
import { Program } from '@/components/hackle/program'
import { ScrollFx } from '@/components/hackle/scroll-fx'

export default function Page() {
  return (
    <>
      {/* Run before the browser restores scroll or follows a stale fragment on reload. */}
      <script dangerouslySetInnerHTML={{ __html: `
        if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
          const previousRestoration = history.scrollRestoration;
          history.scrollRestoration = 'manual';
          if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
          window.addEventListener('pageshow', () => {
            // Browsers can restore the old position just after pageshow.
            requestAnimationFrame(() => requestAnimationFrame(() => {
              window.scrollTo({ top: 0, behavior: 'instant' });
              history.scrollRestoration = previousRestoration;
            }));
          }, { once: true });
        }
      ` }} />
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
        <Sponsors />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
