import React from 'react';

const TopBar = () => (
  <div className="topbar">
    <div className="container">
      <div className="left">
        <a className="link" href="tel:18001234">Hotline: 1800-1234</a>
        <a className="link" href="#">Cửa hàng</a>
        <a className="link" href="#">Chính sách</a>
      </div>
      <div className="right">
        <a className="link" href="/login">Đăng nhập</a>
        <a className="link" href="/register">Đăng ký</a>
      </div>
    </div>
  </div>
);

export default TopBar;
