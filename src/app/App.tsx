import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { WhyHireMeSection } from './components/WhyHireMeSection'
import { AppsSection } from './components/AppsSection'
import { ContactSection } from './components/ContactSection'

export default function App() {
  return (
    <div className="dark min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <WhyHireMeSection />
        <AppsSection />
        <ContactSection />
      </main>
    </div>
  )
}
