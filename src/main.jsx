import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
const s = document.createElement('style')
s.textContent = `*{box-sizing:border-box;margin:0;padding:0}body{overflow:hidden;width:100vw;height:100vh;background:#050508}#root{width:100%;height:100%}::-webkit-scrollbar{width:0}`
document.head.appendChild(s)
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
