import React, { useState } from 'react';
import './Header.css';
import logoImage from '../images/Logo.jpg';

const Header = () => {
  const [focused, setFocused] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo bên trái */}
        <a className="logo" href="/">
          <img src={logoImage} alt="Logo" />
          <span>DUNGDZ STORE</span>
        </a>

        {/* Thanh search giữa */}
        <div className={`search ${focused ? 'focused' : ''}`}>
          <input
            className="search-input"
            placeholder="Free ship từ 0 đồng"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <button className="btn-search">
            <i className="fa-solid fa-search" />
          </button>
        </div>

        {/* Actions bên phải */}
        <nav className="header-actions">
          
          <a href="/register" className="action link">Đăng Kí</a>
          <span className="divider">|</span>
          <a href="/login" className="action link">Đăng Nhập</a>
          <div className="action cart">
            <i className="fa-solid fa-cart-shopping" />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
