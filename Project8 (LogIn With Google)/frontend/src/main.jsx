import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import App from '../src/App.jsx'
import { BrowserRouter ,Route, Routes } from 'react-router-dom'
import GoogleRedirect from './GoogleRedirect.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* Move BrowserRouter here to wrap everything */}
      <Routes>
        <Route path="/auth/google-redirect" element={<GoogleRedirect />} />
        <Route path="/" element={<App />}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)