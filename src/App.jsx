import Navbar from './components/layout/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills3D from './sections/Skills3D'
import Contact from './sections/Contact'
import Footer from './components/layout/Footer'
import './styles/App.css'

function App() {
  return (
    <div className="App bg-gray-900">
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Skills3D />
      <Contact />
      <Footer />
    </div>
  )
}

export default App