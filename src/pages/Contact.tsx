import { Link } from "react-router-dom";

export default function Contact() {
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
        <h2>Thong tin lien he</h2>

        <p>
          <span style={{ color: "gray", fontWeight: "600" }}>Email:</span>
          <span style={{ color: "blue" }}>nvs@gmail.com</span>
        </p>
        <p>
          <span style={{ color: "gray", fontWeight: "600" }}>
            So dien thoai:
          </span>
          0123456789
        </p>
        <p>
          <span style={{ color: "gray", fontWeight: "600" }}>Linkedin:</span>
          <span style={{ color: "blue" }}>linkedin.com/in/nguyenvana</span>
        </p>
      </main>
    </>
  );
}
