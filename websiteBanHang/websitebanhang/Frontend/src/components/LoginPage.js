import { useState } from "react";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import "./LoginPage.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Định dạng email không hợp lệ");
      return;
    }
    setError("");
    alert(`Chào mừng, ${email}!`);
  };

  return (
    <div className="login-page-container">
      <div className="login-form-wrapper">
        <h2 className="login-title">Đăng nhập</h2>
        {error && <p className="login-error">{error}</p>}

        {/* Form login thường */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="input-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="login-button">Đăng nhập</button>
        </form>

        <div className="bottom-links">
          <Link to="/forgot-password">Quên mật khẩu?</Link>
        </div>

        {/* --- Nút Google Login --- */}
        <div className="divider-container">
          <span className="divider-line"></span>
          <span className="divider-text">Hoặc đăng nhập bằng</span>
          <span className="divider-line"></span>
        </div>

        <div className="social-login-container">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              const idToken = credentialResponse.credential;  // ✅ ID Token
              console.log("ID Token FE:", idToken);

              // Decode để xem thông tin user
              const user = jwtDecode(idToken);
              console.log("User info (FE):", user);

              // Gửi token sang backend
              fetch("http://localhost:8080/api/auth/google", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token: idToken })
              })
                .then(res => {
                  if (!res.ok) throw new Error("BE xác minh thất bại");
                  return res.json();
                })
                .then(data => {
                  console.log("User từ BE:", data);
                  alert(`Xin chào ${data.name}`);
                })
                .catch(err => console.error("Lỗi:", err));
            }}
            onError={() => console.log("Login Failed")}
          />
        </div>

        <p className="signup-link">
          Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
        </p>
      </div>
    </div>
  );
}
