import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginWrapper from './Login';
import Portfolio from './Portfolio'; // Import the new Portfolio component

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Login Page (Default) */}
        <Route path="/" element={<LoginWrapper />} />
        
        {/* 2. Portfolio Dashboard (Protected) */}
        <Route path="/dashboard" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;