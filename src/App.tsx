import './App.css'
import Hero from './components/Hero'
import Detalhes from './components/Detalhes'
import Tutorial from './components/Tutorial'
import PorqueAnunciar from './components/PorqueAnunciar'
import Infos from './components/Infos'
import TotemNFC from './components/TotemNFC'
import AITrabalha from './components/AITrabalha'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import CtaBar from './components/CtaBar'
import Footer from './components/Footer'

function App() {
  return (
    <div className="landpage">
      <Hero />
      <Detalhes />
      <Tutorial />
      <PorqueAnunciar />
      <Infos />
      <TotemNFC />
      <AITrabalha />
      <Testimonials />
      <Faq />
      <CtaBar />
      <Footer />
    </div>
  )
}

export default App
