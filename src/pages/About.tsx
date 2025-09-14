import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <div className="nav-bar">
        <span>
          <Link to={"/"} className="nav-link">
            Home
          </Link>
        </span>
        <span>
          <Link to={"/about"} className="nav-link">
            About
          </Link>
        </span>
        <span>
          <Link to={"/contact"} className="nav-link">
            Contact
          </Link>
        </span>
      </div>

      <main>
        <h2>Gioi thieu ban than</h2>
        <p>
          Xin chao, toi la{" "}
          <span style={{ color: "blue", fontWeight: "600" }}>Nguyen Van A</span>
          , một lập trình viên Frontend đầy đam mê. Tôi yêu thích việc xây dựng
          các ứng dụng web hiện đại và tối ưu trải nghiệm người dùng.
        </p>
        <p>
          <span style={{ color: "gray", fontWeight: "600" }}>Sở thích:</span>{" "}
          Đọc sách, viết code và đi du lịch.
        </p>
        <p>
          <span style={{ color: "gray", fontWeight: "600" }}>Mục tiêu:</span>{" "}
          Trở thành một lập trình viên xuất sắc và tạo ra những sản phẩm công
          nghệ có giá trị!
        </p>
      </main>
    </>
  );
}
