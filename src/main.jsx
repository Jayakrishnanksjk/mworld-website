import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/sofia-sans-semi-condensed'
import '@fontsource-variable/sofia-sans'
import './index.css'
import App from './App.jsx'
import { startTracking } from './lib/track.js'

startTracking()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
