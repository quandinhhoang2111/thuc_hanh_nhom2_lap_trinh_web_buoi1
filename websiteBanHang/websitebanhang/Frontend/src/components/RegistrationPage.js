import { useState } from "react";
import { Link } from "react-router-dom";
import './RegistrationPage.css';

export default function RegistrationPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu không khớp");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Định dạng email không hợp lệ");
      return;
    }
    setError("");
    alert(`Đăng ký thành công cho, ${username}!`);
  };

  return (
    <div className="registration-page-container">
      <div className="registration-form-wrapper">
        <h2 className="registration-title">
          Đăng ký
        </h2>
        {error && (
          <p className="registration-error">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="input-group">
            <label className="input-label">
              Tên người dùng
            </label>
            <input
              type="text"
              className="registration-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập tên của bạn"
            />
          </div>
          <div className="input-group">
            <label className="input-label">
              Email
            </label>
            <input
              type="email"
              className="registration-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="input-group">
            <label className="input-label">
              Mật khẩu
            </label>
            <input
              type="password"
              className="registration-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div className="input-group">
            <label className="input-label">
             Xác nhận mật khẩu
            </label>
            <input
              type="password"
              className="registration-input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="registration-button"
          >
            Đăng ký
          </button>
        </form>
        <p className="login-link">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}