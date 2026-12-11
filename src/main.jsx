import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ComingSoon from './ComingSoon.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {__COMING_SOON__ ? <ComingSoon /> : <App />}
  </StrictMode>,
)
