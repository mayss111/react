import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './Ecmascript/exercice1.js'
import './Ecmascript/exercice2.js'
import './Ecmascript/exercice3.js'
import './Ecmascript/exercice4.js'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
