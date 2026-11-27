import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<div>Startseite</div>} />
        <Route path="/about" element={<div>About</div>} />
        <Route path="/skills" element={<div>Skills</div>} />
        <Route path="/projects" element={<div>Projekte</div>} />
        <Route path="/projects/:slug" element={<div>Projekt Detail</div>} />
        <Route path="/contact" element={<div>Kontakt</div>} />
        <Route path="/impressum" element={<div>Impressum</div>} />
      </Route>
    </Routes>
  )
}

export default App
