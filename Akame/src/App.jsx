import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './componentes/Header.jsx'
import ListaNightRaid from './componentes/ListaNightRaid.jsx'
import nightRaidImg from './assets/Night Raid.jpg'
import { FiInstagram, FiGithub, FiMail } from 'react-icons/fi'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <Header />
      <main className="fade-in">
        <img src={nightRaidImg} alt="Night Raid" className="hero-image" height="400" width="600" />
        <ListaNightRaid />
      </main>
      <footer className="footer">
        <p>&copy; 2026 Todos os direitos reservados.</p>
        <div className="social-links">
          <a href="https://instagram.com/grah_hz" target="_blank" rel="noopener noreferrer">
            <FiInstagram className="social-icon" />
          </a>
          <a href="https://github.com/DaviGrah2" target="_blank" rel="noopener noreferrer">
            <FiGithub className="social-icon" />
          </a>
          <a href="mailto:davigrah2010@gmail.com">
            <FiMail className="social-icon" />
          </a>
        </div>
      </footer>
    </div>     
  )
}

export default App
