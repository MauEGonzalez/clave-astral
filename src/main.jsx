import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // Esto importa nuestros estilos globales

// Esta es la magia:
// 1. Busca el <div id="root"> en tu index.html
// 2. Renderiza tu componente <App /> dentro de él.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)