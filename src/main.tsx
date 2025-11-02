import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GymFitApp } from './GymFitApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GymFitApp />
  </StrictMode>,
)
