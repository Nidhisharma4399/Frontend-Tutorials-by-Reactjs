import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from "./pages/Home.jsx";
import Blogs from "./pages/Blogs.jsx";
import Contact from "./pages/Contact.jsx";
import Nopage from "./Pages/Nopage.jsx";
import Layout from "./Pages/Layout.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route path="/" element={ <Layout/> }>
                <Route index element={ <Home /> } path="home"></Route>
                <Route path="blogs" element={ <Blogs/> }></Route>
                <Route path="contact" element={ <Contact /> }></Route>
            </Route> 
            <Route path="*" element={ <Nopage/> }></Route> 
        </Routes>
    </BrowserRouter>
    <App />
  </StrictMode>,
)