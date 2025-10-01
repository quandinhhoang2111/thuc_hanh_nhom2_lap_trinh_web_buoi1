import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPasswordPage.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Vui lòng nhập email của bạn");
      setMessage("");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Email không hợp lệ");
      setMessage("");
      return;
    }

    // Sau này gọi API backend ở đây
    setError("");
    setMessage("Liên kết đặt lại mật khẩu đã được gửi đến email của bạn");
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-box">
        <h2>Quên mật khẩu</h2>
        <p className="subtitle">
          Nhập email của bạn để nhận liên kết đặt lại mật khẩu.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Nhập email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          {error && <p className="error">{error}</p>}
          {message && <p className="success">{message}</p>}
          <button type="submit" className="btn-submit">
            Gửi liên kết
          </button>
        </form>
        <div className="extra-links">
          <Link to="/login">Quay lại đăng nhập</Link>
          <span> | </span>
          <Link to="/register">Đăng ký tài khoản mới</Link>
        </div>
      </div>
    </div>
  );
}
