// main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Homepage from './Homepage.jsx';
import FirstPage from './FirstPage.jsx';         // ✅ fixed path
import Secondpage from './Secondpage.jsx';       // ✅ fixed path
import ThirdPage from './ThirdPage.jsx';         // ✅ fixed path
import NoPage from './NoPage.jsx';               // ✅ fixed path

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/HomePage" element={<Homepage />} />
        <Route path="/Firstpage" element={<FirstPage />} />
        <Route path="/Secondpage" element={<Secondpage />} />
        <Route path="/Thirdpage" element={<ThirdPage />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);

