import { FaTruck, FaRedo, FaHeadset, FaCreditCard } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Hàng trên: tiện ích */}
      <div className="footer-top">
        <div className="feature">
          <FaTruck size={28} />
          <div>
            <h4>Miễn phí vận chuyển</h4>
            <p>Áp dụng cho mọi đơn hàng từ 500k</p>
          </div>
        </div>
        <div className="feature">
          <FaRedo size={28} />
          <div>
            <h4>Đổi hàng dễ dàng</h4>
            <p>7 ngày đổi hàng vì bất kì lí do gì</p>
          </div>
        </div>
        <div className="feature">
          <FaHeadset size={28} />
          <div>
            <h4>Hỗ trợ nhanh chóng</h4>
            <p>HOTLINE 24/7: 0964942121</p>
          </div>
        </div>
        <div className="feature">
          <FaCreditCard size={28} />
          <div>
            <h4>Thanh toán đa dạng</h4>
            <p>COD, Visa, MasterCard, Napas</p>
          </div>
        </div>
      </div>

      {/* Hàng dưới: thông tin chi tiết */}
      <div className="footer-bottom">
        {/* Giới thiệu */}
        <div className="footer-col">
          <h3>Cửa hàng CellphoneX</h3>
          <p>
            Hệ thống cửa hàng bán máy tính và điện thoại hàng đầu Việt Nam,
            hướng tới thời đại hiện đại hóa.
          </p>
          <div className="social-icons">
            <a
              href="https://www.facebook.com/oxuandung.351930/"
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/dung18112004/"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.tiktok.com/@.xun.dng8"
              target="_blank"
              rel="noopener noreferrer"
              title="TikTok"
            >
              <FaTiktok />
            </a>
            <a
              href="https://www.youtube.com/@Xu%C3%A2nD%C5%A9ng%C4%90%E1%BB%97"
              target="_blank"
              rel="noopener noreferrer"
              title="YouTube"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Liên hệ */}
        <div className="footer-col">
          <h3>Thông tin liên hệ</h3>
          <p>
            <strong>Địa chỉ:</strong> 97 Man Thiện, phường Tân Phú, Thủ Đức, Hồ
            Chí Minh
          </p>
          <p>
            <strong>Điện thoại:</strong> 0964942121
          </p>
          <p>
            <strong>Fax:</strong> 0904636356
          </p>
          <p>
            <strong>Email:</strong> cskh@CellphoneX.vn
          </p>
        </div>

        {/* Nhóm liên kết */}
        <div className="footer-col">
          <h3>Nhóm liên kết</h3>
  <p>Tìm kiếm</p>
  <p>Giới thiệu</p>
  <p>Chính sách đổi trả</p>
  <p>Chính sách bảo mật</p>
  <p>Tuyển dụng</p>
  <p>Liên hệ</p>
        </div>

        {/* Đăng ký nhận tin */}
        <div className="footer-col">
          <h3>Đăng ký nhận tin</h3>
          <p>
            Để cập nhật sản phẩm mới, ưu đãi đặc biệt và thông tin giảm giá.
          </p>
          <div className="subscribe-box">
            <input type="email" placeholder="Nhập email của bạn" />
            <button>Đăng ký</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
