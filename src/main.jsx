import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/figtree/index.css'
import '@fontsource-variable/gabarito/index.css'
import './index.css'
import App from './App.jsx'
import Curriculo from './Curriculo.jsx'

const ehCurriculo = window.location.pathname.replace(/\/$/, '') === '/curriculo'

createRoot(document.getElementById('root')).render(
  <StrictMode>{ehCurriculo ? <Curriculo /> : <App />}</StrictMode>,
)
