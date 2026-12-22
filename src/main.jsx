import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'

// After a new version goes online, an open tab may ask for a file that is gone: reload once.
window.addEventListener('vite:preloadError', () => {
  const last = Number(sessionStorage.getItem('reloadedAt') || 0)
  if (Date.now() - last < 30000) return
  sessionStorage.setItem('reloadedAt', String(Date.now()))
  window.location.reload()
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
