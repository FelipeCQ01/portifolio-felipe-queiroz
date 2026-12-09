import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/figtree/index.css'
import '@fontsource-variable/gabarito/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './index.css'
import App from './App'
import Curriculo from './Curriculo'

const ehCurriculo = window.location.pathname.replace(/\/$/, '') === '/curriculo'

createRoot(document.getElementById('root')!).render(
  <StrictMode>{ehCurriculo ? <Curriculo /> : <App />}</StrictMode>,
)
