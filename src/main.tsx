import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are bundled locally – no request to Google or any other CDN (GDPR).
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './styles/index.css'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('Root element #root is missing in index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
