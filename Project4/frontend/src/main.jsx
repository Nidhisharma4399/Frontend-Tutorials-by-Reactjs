import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './Pages/Layout.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Contact from './Pages/Contact.jsx';
import Services from './Pages/Services.jsx';
import Blog from './Pages/Blog.jsx';
import NoPage from './Pages/NoPage.jsx';
import LoginForm from './Pages/LoginForm.jsx';
import TablePage from './Pages/TablePage.jsx';
import Register from './Pages/Register.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Parent route */}
        <Route path="/" element={<Layout />}/>
        <Route path="loginform" element={<LoginForm />} />
        <Route path="/table" element={<TablePage />} />
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="services" element={<Services />} />
        <Route path="blog" element={<Blog />} />
        <Route path="*" element={<NoPage />} />
        <Route path="register" element={<Register />}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
