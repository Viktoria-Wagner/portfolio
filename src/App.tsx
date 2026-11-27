import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<div>Startseite</div>} />
      <Route path="/about" element={<div>About</div>} />
      <Route path="/skills" element={<div>Skills</div>} />
      <Route path="/projects" element={<div>Projekte</div>} />
      <Route path="/projects/:slug" element={<div>Projekt Detail</div>} />
      <Route path="/contact" element={<div>Kontakt</div>} />
      <Route path="/impressum" element={<div>Impressum</div>} />
    </Routes>
  )
}

export default App
