import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom'
import App from './App'
import ThemeProvider from './context/ThemeContext'
import './index.css'


createRoot(document.getElementById('root')).render(
<React.StrictMode>
<ThemeProvider>
<Router>
<App />
</Router>
</ThemeProvider>
</React.StrictMode>
)