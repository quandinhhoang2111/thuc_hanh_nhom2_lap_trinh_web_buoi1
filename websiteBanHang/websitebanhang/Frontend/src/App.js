import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import './styles/theme.css';

// Các trang có sẵn
import LoginPage from './components/LoginPage';
import RegistrationPage from './components/RegistrationPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';

// 👉 Trang catalog mới
import CatalogPage from './CatalogPage';

function App() {
  return (
    <div className="app">
      <Routes>
        {/* Trang chủ dùng CatalogPage */}
        <Route path="/" element={<CatalogPage />} />

        {/* Các trang khác */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </div>
  );
}

export default App;
