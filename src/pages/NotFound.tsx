import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <img
        src="https://marketplace.canva.com/ifxOU/MAEazbifxOU/1/tl/canva-sad-face-emoticon-MAEazbifxOU.png"
        alt=""
      />
      <h3>Trang bạn tìm không tồn tại</h3>
      <p className="note">
        Có thể đường dẫn bạn nhập sai hoặc trang đã được chuyển
      </p>

      <div className="btn-group">
        <button className="back-home" onClick={() => navigate("/")}>
          Quay về trang chủ
        </button>
        <button className="back" onClick={() => navigate("/about")}>
          Quay lại
        </button>
      </div>

      <p className="note">
        Có thể đường dẫn bạn nhập sai hoặc trang đã được chuyển
      </p>
    </div>
  );
}
