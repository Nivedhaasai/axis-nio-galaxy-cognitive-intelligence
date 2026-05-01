import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AxisSimulationProvider } from './context/AxisSimulationContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AxisSimulationProvider>
        <App />
      </AxisSimulationProvider>
    </BrowserRouter>
  </StrictMode>,
)
