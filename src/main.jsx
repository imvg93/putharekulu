import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Support a plain "/admin" URL as well as the hash route "#/admin".
if (/\/admin\/?$/.test(window.location.pathname) && !window.location.hash) {
  window.location.replace(window.location.pathname.replace(/admin\/?$/, '') + '#/admin')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
