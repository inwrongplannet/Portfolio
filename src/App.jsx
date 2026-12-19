import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Work from './components/Work'
import About from './components/About'
import Results from './components/Results'
import Footer from './components/Footer'

export default function App() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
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
