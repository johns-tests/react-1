import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CounterButton from './CounterButton.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterButton />
  </StrictMode>,
)
