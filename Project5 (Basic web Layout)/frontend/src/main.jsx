import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// ✅ Ensure correct case-sensitive paths
import Layout from './Pages/Layout';
import NoPage from './Pages/NoPage';
import LoginForm from './Pages/LoginForm'; // removed .jsx to avoid Vite resolution issue
import TablePage from './Pages/TablePage';
import Register from './Pages/Register';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Parent route */}
        <Route path="/" element={<Layout />} />
        <Route path="/loginform" element={<LoginForm />} />
        <Route path="/table" element={<TablePage />} />  
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
