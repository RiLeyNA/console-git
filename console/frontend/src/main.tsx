import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// Import legacy CSS (IMPORTANT: Preserves pixel-perfect styling)
import './assets/css/variables.css'
import './assets/css/main.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
