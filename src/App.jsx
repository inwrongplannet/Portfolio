import Masthead from './components/Masthead'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Work from './components/Work'
import About from './components/About'
import Results from './components/Results'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="page">
      <a href="#main" className="skip-link">Skip to content</a>
      <Masthead />
      <main id="main">
        <Hero />
        <Experience />
        <Work />
        <About />
        <Results />
      </main>
      <Footer />
    </div>
  )
}
